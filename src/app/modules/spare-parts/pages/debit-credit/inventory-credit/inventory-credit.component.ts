import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Observable } from "rxjs";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../../shared/components/records-per-page/records-per-page.component";
import {
  SortableTableComponent,
  TableColumnSort,
} from "../../../../../shared/components/sortable-table/sortable-table.component";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { Credit } from "../../../models/credit/credit.interface";
import { SparesService } from "../../../services/spares.service";
import { LIST_CREDIT_COLUMNS } from "../../../table-configs/credit.coulmns";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-inventory-credit",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    RecordsPerPageComponent,
    PaginationComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./inventory-credit.component.html",
  styleUrl: "./inventory-credit.component.css",
})
export class InventoryCreditComponent implements OnInit {
  rows: any[] = [];
  editingIndex: number | null = null;
  operationType: string;
  SparesService = inject(SparesService);
  inventoryCredit$ = new Observable<any>();
  filterForm: FormGroup;
  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  pageSize = 10;
  currentPage = 1;
  pagedRows: any[] = [];
  fb: FormBuilder = inject(FormBuilder);
  originalRows: any[] = [];
  // Sorting state
  sortColumn: string = "";
  sortDirection: "asc" | "desc" = "asc";
  filteredRows: any[] = [];
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  columns: TableColumnSort[] = LIST_CREDIT_COLUMNS;
  // MastersService = inject(MastersService)
  constructor(
    private sparesService: SparesService,
    private sharedService: SharedDataService,
    private excelExportService: ExcelExportService,
    private sharedService2: SharedDataService2
  ) {}

  ngOnInit(): void {
    this.sharedService2.refresh$.subscribe(() => {
      this.loadCreditData();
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

    this.sparesService.getCreditList().subscribe((data: any[]) => {
      this.rows = data;
      this.originalRows = [...data];
      this.filteredRows = [...data];
      this.updatePagedRows();
    });
  }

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

  // Get sort indicator
  getSortIndicator(column: string): string {
    if (this.sortColumn !== column) return "▼";
    return this.sortDirection === "asc" ? "▼" : "▲";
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

  loadCreditData(): void {
    this.inventoryCredit$ = this.sparesService.getCreditList();

    this.sparesService.getCreditList().subscribe((data: any[]) => {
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

  blockInvalidKeys(event: KeyboardEvent): void {
    if (["-", "+", "e", "E", ".", ","].includes(event.key)) {
      event.preventDefault();
    }
  }

  editRow(index: number): void {
    this.editingIndex = index;
  }

  saveRow(pageIndex: number): void {
    // compute index in the full rows array
    const globalIndex = (this.currentPage - 1) * this.pageSize + pageIndex;
    const updatedRow = this.rows[globalIndex];

    const creditBody: Credit = {
      Id: updatedRow.ID,
      Quantity: updatedRow.enterCreditQty,
      CrDrFlag: "CREDIT",
      Remark: updatedRow.remark,
    };

    this.sparesService.updateCredit(creditBody).subscribe({
      next: (response: any) => {
        const message =
          response.description || "Inventory Credited Successfully.";
        const type = response.type === "ERROR" ? "error" : "success";

        if (type === "success") {
          updatedRow.ClosingQuantity += creditBody.Quantity;
          updatedRow.AvailableQuantity += creditBody.Quantity;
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
  }

  cancelEdit(): void {
    this.editingIndex = null;
    this.loadCreditData();
  }

  handleLinkClick(event: any): void {}

  deleteRow(event: any): void {}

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
      "InventoryCreditList"
    );
  }
}
