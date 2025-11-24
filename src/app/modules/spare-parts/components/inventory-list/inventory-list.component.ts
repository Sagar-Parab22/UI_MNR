import { CommonModule } from "@angular/common";
import { Component, inject, Input, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { InventoryThumbComponent } from "../inventory-thumb/inventory-thumb.component";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { Router } from "@angular/router";
import { SparesService } from "../../services/spares.service";
import { Observable, map } from "rxjs";
import { TableColumnSort } from "../../models/table-col-sort";
import { LIST_INVENTORY_COLUMNS } from "../../../masters/table-configs/list-inventory.column";
import { SortableTableComponent } from "../../../../shared/components/sortable-table/sortable-table.component";
import { ExcelExportService } from "../../../../shared/components/export-excel/export-excel.service";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";

interface SparePart {
  ID: number;
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  IsRefrigerant: boolean;
  OpeningQuantity: number;
  StockInQuantity: number;
  ReservedQuantity: number;
  IssuanceQuantity: number;
  ConsumedQuantity: number;
  IsActive: boolean;
  currencyCode?: string;
}

@Component({
  selector: "app-inventory-list",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    InventoryThumbComponent,
    PaginationComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./inventory-list.component.html",
  styleUrl: "./inventory-list.component.css",
})
export class InventoryListComponent implements OnInit {
  tableViewEnabled: boolean = false;
  isTableView = true;
  filterForm: FormGroup;

  @Input() partNo: string;
  spareParts: SparePart[] = [];
  loading: boolean = false;
  error: string | null = null;
  columns: TableColumnSort[] = LIST_INVENTORY_COLUMNS;
  sparePartsList$: Observable<SparePart[]>;
  ActiveStatus: Observable<SparePart[]>;
  canEditRow = true;
  canDeleteRow = true;

  pendingDeleteRow: SparePart | null = null;
  pendingActivateRow: boolean = false;
  deleteMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: number | null = null;

  fb: FormBuilder = inject(FormBuilder);
  sharedService2 = inject(SharedDataService2);
  filteredRows: any[] = [];
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  private readonly sparesService = inject(SparesService);
  private readonly router = inject(Router);
  constructor(private excelExportService: ExcelExportService) {}

  ngOnInit(): void {
    this.loadSpareParts();
    this.filterForm = this.fb.group({
      search: [""],
    });

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null); // Clear it from service too
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });

    this.sharedService2.refresh$.subscribe(() => {
      this.sparePartsList$.subscribe((data) => {
        this.filteredRows = data;
      });
    });
  }

  private loadSpareParts(): void {
    this.sparePartsList$ = this.sparesService.getSpareParts().pipe(
      map((spares) =>
        spares.map((spare) => ({
          ...spare,
          canDelete: spare.IsActive,
        }))
      )
    );
  }

  newInventory(): void {
    this.router.navigate(["spares/inventory/add"]);
  }

  catalogue(): void {
    this.router.navigate(["spares/inventory/catalogue"]);
  }

  cancelDelete(): void {
    this.clearTogglePrompt();
  }

  cancelActivate(): void {
    this.clearTogglePrompt();
  }

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
    this.pendingDeleteId = null;
    this.deleteMessage = null;
    this.pendingActivateRow = false;
  }

  private clearTogglePrompt(): void {
    this.clearDeletePrompt();
  }

  deleteRow(row: SparePart): void {
    if (!row.IsActive) {
      const message = "Cannot delete inactive inventory items.";
      const type = "error";
      this.sharedService2.setStatusMessage(message, type);
      return;
    }
    this.pendingDeleteRow = row;
    this.pendingDeleteId = row.ID;
  }

  // --- CONSOLIDATED TOGGLE ACTION (REPLACING confirmDelete AND confirmActivate) ---
  confirmDelete(): void {
    if (!this.pendingDeleteId) return;
    this.sparesService.deleteStockInventory(this.pendingDeleteId).subscribe({
      next: (response: any) => {
        let message: string;
        let type: "success" | "error" = "error";
        if (response.type === "ERROR") {
          message = response.description || "Inventory InActivation Failed.";
          type = "error";
        } else {
          message = "Inventory InActivated Successfully.";
          type = "error";
        }
        this.sharedService2.setStatusMessage(message, type);
        this.statusMessage = message;
        this.statusType = type;
        this.error = null;
        this.loadSpareParts();
        this.clearDeletePrompt();
      },
      error: (err) => {
        console.error("Inactivation failed:", err);
        const errorMessage =
          err?.error?.description ||
          "Failed to inactivate inventory. Please try again.";
        this.error = errorMessage;
        this.sharedService2.setStatusMessage(errorMessage, "error");
        this.clearDeletePrompt();
      },
    });
  }

  confirmActivate(): void {
    if (!this.pendingDeleteId) return;
    this.sparesService.deleteStockInventory(this.pendingDeleteId).subscribe({
      next: (response: any) => {
        let message: string;
        let type: "success" | "error" = "success";

        if (response.type === "ERROR") {
          message = response.description || "Inventory Activation Failed.";
          type = "error";
        } else {
          message = "Inventory Activated successfully.";
          type = "success";
        }
        this.sharedService2.setStatusMessage(message, type);
        this.statusMessage = message;
        this.statusType = type;
        this.error = null;
        this.loadSpareParts();
        this.clearDeletePrompt();
      },
      error: (err) => {
        console.error("Activation failed:", err);
        const errorMessage =
          err?.error?.description ||
          "Failed to activate inventory. Please try again.";
        this.error = errorMessage;
        this.sharedService2.setStatusMessage(errorMessage, "error");
        this.clearDeletePrompt();
      },
    });
  }

  goToPartView(partNo: string): void {
    this.router.navigate(["spares/inventory/edit", partNo]);
  }

  editPart(part: SparePart): void {
    if (!part.IsActive) {
      this.pendingActivateRow = true;
      this.pendingDeleteId = part.ID;
      return;
    }
    this.router.navigate(["spares/inventory/add"], {
      queryParams: { id: part.ID },
    });
  }

  // confirmActivate(): void {
  //   if (this.pendingDeleteId) {
  //     this.sparesService.deleteStockInventory(this.pendingDeleteId).subscribe({
  //       next: () => {
  //         this.deleteMessage = 'Inventory deleted successfully.';
  //         this.loadSpareParts();
  //         this.clearDeletePrompt();
  //       },
  //       error: (err) => {
  //         console.error('Delete failed:', err);
  //         this.error = 'Failed to delete inventory.';
  //         this.clearDeletePrompt();
  //       }
  //     });
  //   }
  // }

  deletePart(partNo: string): void {
    console.log("Delete part:", partNo);
  }

  addStock(partNo: string): void {
    console.log("Add stock for part:", partNo);
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["spares/inventory/view"], {
      queryParams: { id: row.ID },
    });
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
      "SparePartsInventoryList"
    );
  }
}
