import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SortIconComponent } from "../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { SparesService } from "../../../services/spares.service";
import { Debit } from "../../../models/debit/debit.interface";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { RecordsPerPageComponent } from "../../../../../shared/components/records-per-page/records-per-page.component";
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";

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
  sortColumn: string = "";
  sortDirection: string = "";

  SparesService = inject(SparesService);
  // MastersService = inject(MastersService)
  constructor(
    private sparesService: SparesService,
    private sharedService: SharedDataService
  ) {}
  // ngOnInit(): void {
  //   this.SparesService.getCredit1();
  //   this.MastersService.viewComponent()
  // }

  ngOnInit(): void {
    this.sharedService.refresh$.subscribe(() => {
      this.loadDebitData();
    });

    this.filterForm = this.fb.group({
      search: [""],
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.filterForm.get("search")!.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });
  }

  onSort({ column, direction }: { column: string; direction: string }) {
    this.sortColumn = column;
    this.sortDirection = direction;

    this.rows.sort((a, b) => {
      const aVal = a[column];
      const bVal = b[column];

      if (aVal == null) return direction === "asc" ? 1 : -1;
      if (bVal == null) return direction === "asc" ? -1 : 1;

      if (typeof aVal === "number" && typeof bVal === "number") {
        return direction === "asc" ? aVal - bVal : bVal - aVal;
      } else {
        return direction === "asc"
          ? String(aVal).localeCompare(String(bVal))
          : String(bVal).localeCompare(String(aVal));
      }
    });

    this.updatePagedRows(); // If you paginate manually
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
    this.sparesService.getDebitList().subscribe((data: any[]) => {
      this.rows = data;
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

  saveRow(index: number): void {
    const updatedRow = this.rows[index];

    const debitBody: Debit = {
      Id: updatedRow.ID,
      Quantity: updatedRow.enterDebitQty,
      CrDrFlag: "DEBIT",
      Remark: updatedRow.remark,
    };

    this.sparesService.updateDedit(debitBody).subscribe({
      next: () => {
        updatedRow.ClosingQuantity += debitBody.Quantity;
        updatedRow.AvailableQuantity += debitBody.Quantity;

        this.editingIndex = null;
        this.sharedService.setSuccessMessage("Inventory Debited successfully.");
      },
      error: (err) => console.error("Update failed:", err),
    });

    this.sparesService.getDebitList();
  }

  cancelEdit(): void {
    this.editingIndex = null;
  }
}
