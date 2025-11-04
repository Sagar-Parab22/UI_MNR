import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../../shared/components/records-per-page/records-per-page.component";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { Debit } from "../../../models/debit/debit.interface";
import { TableColumnSort } from "../../../models/table-col-sort";
import { SparesService } from "../../../services/spares.service";
import { LIST_DEBIT_COLUMNS } from "../../../table-configs/debit.columns";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { Observable } from "rxjs/internal/Observable";

@Component({
  selector: "app-inventory-debit",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    FormsModule,
    RecordsPerPageComponent,
    PaginationComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./inventory-debit.component.html",
  styleUrl: "./inventory-debit.component.css",
})
export class InventoryDebitComponent implements OnInit {
  rows: any[] = [];
  editingIndex: number | null = null;
  operationType: "DEBIT";
  successMessage: string | null = null;
  pageSize = 10;
  currentPage = 1;
  pagedRows: any[] = [];
  filterForm: FormGroup;
  fb: FormBuilder = inject(FormBuilder);
  originalRows: any[] = [];
  filteredRows: any[] = [];
  inventoryDedit$ = new Observable<any>();
  sortColumn: string = "";
  sortDirection: "asc" | "desc" = "asc";
  columns: TableColumnSort[] = LIST_DEBIT_COLUMNS;
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  SparesService = inject(SparesService);
  constructor(
    private sparesService: SparesService,
    private sharedService: SharedDataService,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    this.sharedService2.refresh$.subscribe(() => {
      this.loadDebitData();
    });

    this.filterForm = this.fb.group({
      search: [""],
    });

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null); // Clear it from service too
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });

    this.filterForm.get("search")!.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });

    this.sparesService.getDebitList().subscribe((data: any[]) => {
      this.rows = data;
      this.originalRows = [...data];
      this.filteredRows = [...data];
      this.updatePagedRows();
    });
  }

  // Sort function
  sort(column: string): void {
    if (this.sortColumn === column) {
      this.sortDirection = this.sortDirection === "asc" ? "desc" : "asc";
    } else {
      this.sortColumn = column;
      this.sortDirection = "asc";
    }

    this.rows.sort((a, b) => {
      const valueA = a[column];
      const valueB = b[column];

      if (valueA === null || valueA === undefined) return 1;
      if (valueB === null || valueB === undefined) return -1;

      if (typeof valueA === "string" && typeof valueB === "string") {
        return this.sortDirection === "asc"
          ? valueA.localeCompare(valueB)
          : valueB.localeCompare(valueA);
      }

      return this.sortDirection === "asc" ? valueA - valueB : valueB - valueA;
    });

    this.updatePagedRows();
  }

  getSortIndicator(column: string): string {
    if (this.sortColumn !== column) return "▼";
    return this.sortDirection === "asc" ? "▼" : "▲";
  }

  blockInvalidKeys(event: KeyboardEvent): void {
    if (["-", "+", "e", "E", ".", ","].includes(event.key)) {
      event.preventDefault();
    }
  }

  applyFilter(searchTerm: string): void {
    searchTerm = searchTerm.toLowerCase();

    const filteredRows = this.originalRows.filter((row) =>
      Object.values(row).some(
        (val) =>
          val != null && val.toString().toLowerCase().includes(searchTerm)
      )
    );

    this.rows = filteredRows;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  onPageChanged(page: number): void {
    this.currentPage = page;
    this.updatePagedRows();
  }

  onPageSizeChanged(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  loadDebitData(): void {
    this.inventoryDedit$ = this.sparesService.getDebitList();
    this.sparesService.getDebitList().subscribe((data: any[]) => {
      this.rows = [...data];
      this.originalRows = [...data];
      this.updatePagedRows();
    });
  }

  updatePagedRows(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedRows = this.rows.slice(startIndex, endIndex);
  }

  editRow(index: number): void {
    this.editingIndex = index;
  }

  saveRow(pageIndex: number): void {
    const globalIndex = (this.currentPage - 1) * this.pageSize + pageIndex;
    const updatedRow = this.rows[globalIndex];

    if (updatedRow.enterDebitQty > updatedRow.AvailableQuantity) {
      this.sharedService2.setStatusMessage(
        "Debit Quantity should be less than Available Quantity",
        "error"
      );
      return;
    }

    const debitBody: Debit = {
      Id: updatedRow.ID,
      Quantity: updatedRow.enterDebitQty,
      CrDrFlag: "DEBIT",
      Remark: updatedRow.remark,
    };

    this.sparesService.updateDedit(debitBody).subscribe({
      next: (response: any) => {
        const message =
          response.description || "Inventory Debited Successfully.";
        const type = response.type === "ERROR" ? "error" : "success";
        if (type === "success") {
          updatedRow.ClosingQuantity -= debitBody.Quantity;
          updatedRow.AvailableQuantity -= debitBody.Quantity;
          updatedRow.ConsumedQuantity += debitBody.Quantity;
          this.editingIndex = null;
          this.updatePagedRows();
        }

        this.sharedService2.setStatusMessage(message, type);
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
      },
    });

    this.sparesService.getDebitList();
  }

  cancelEdit(): void {
    this.editingIndex = null;
    this.loadDebitData();
  }

  exportToExcel(): void {
    const visibleColumnKeys = this.columns.map((col) => col.field);
    const columnLabels = this.columns.reduce(
      (acc: Record<string, string>, col) => {
        acc[col.field] = col.label;
        return acc;
      },
      {}
    );
    const filteredData = (this.filteredRows || []).map((row: any) => {
      const filteredRow: any = {};
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(
      filteredData,
      "InventoryDebitList"
    );
  }
}
