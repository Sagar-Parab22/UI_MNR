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
    this.clearDeletePrompt();
  }

  cancelActivate(): void {
    this.pendingActivateRow = false;
    this.pendingDeleteId = null;
    this.deleteMessage = null;
  }

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
    this.pendingDeleteId = null;
    this.deleteMessage = null;
    this.pendingActivateRow = false;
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

  confirmDelete(): void {
    if (this.pendingDeleteId) {
      this.sparesService.deleteStockInventory(this.pendingDeleteId).subscribe({
        next: () => {
          this.deleteMessage = "Inventory deleted successfully.";
          this.loadSpareParts();
          this.clearDeletePrompt();
        },
        error: (err) => {
          console.error("Delete failed:", err);
          this.error = "Failed to delete inventory.";
          this.clearDeletePrompt();
        },
      });
    }
  }

  goToPartView(partNo: string): void {
    this.router.navigate(["spares/inventory/edit", partNo]);
  }

  // editPart(part: SparePart): void {
  //
  //   if(part.IsActive == false){
  //   this.pendingActivateRow = true;
  //     this.confirmActivate();
  //   }else if(part.IsActive == true){
  //     this.router.navigate(['spares/inventory/add'], {
  //       queryParams: { id: part.ID }
  //     });
  //   }
  // }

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

  confirmActivate(): void {
    if (this.pendingDeleteId) {
      this.sparesService.deleteStockInventory(this.pendingDeleteId).subscribe({
        next: () => {
          this.deleteMessage = "Inventory activated successfully.";
          this.loadSpareParts();
          this.clearDeletePrompt(); // ✅ Use this instead of cancelActivate
        },
        error: (err) => {
          console.error("Activation failed:", err);
          this.error = "Failed to activate inventory.";
          this.clearDeletePrompt(); // ✅ Consistent cleanup
        },
      });
    }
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
