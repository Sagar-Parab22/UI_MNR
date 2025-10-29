import { CommonModule } from "@angular/common";
import {
  Component,
  ElementRef,
  inject,
  Injector,
  ViewChild,
} from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Router } from "@angular/router";
import { SparesService } from "../../services/spares.service";
import { LogClass } from "../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { SharedDataService } from "../../../../shared/service/shared-data.service";
import { RecordsPerPageComponent } from "../../../../shared/components/records-per-page/records-per-page.component";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../shared/components/export-excel/export-excel.service";
import { LoaderComponent } from "../../../../shared/components/loader/loader.component";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";

@LogClass()
@Component({
  selector: "app-inventory-mapping",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    RecordsPerPageComponent,
    PaginationComponent,
    ReactiveFormsModule,
    LoaderComponent,
    StatusMessageComponent,
  ],
  templateUrl: "./inventory-mapping.component.html",
  styleUrl: "./inventory-mapping.component.css",
})
export class InventoryMappingComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  tableData: any[] = [];
  expandedRows: { [key: number]: boolean } = {};
  sparesService = inject(SparesService);
  childMappings: { [StockPartCode: string]: any[] } = {};
  successMessage: string | null = null;
  sharedService = inject(SharedDataService);
  pageSize = 10;
  currentPage = 1;
  pagedRows: any[] = [];
  searchForm: FormGroup;
  fb: FormBuilder = inject(FormBuilder);
  originalRows: any[] = [];
  filteredRows: any[] = [];
  loading = false;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  pendingDeleteRow: any = null;
  @ViewChild("deleteMessage") deleteMessageRef!: ElementRef;

  constructor(
    public inject: Injector,
    private router: Router,
    private excelExportService: ExcelExportService,
    private sharedService2: SharedDataService2
  ) {
    super(inject);
  }

  columns = [
    { field: "Code", label: "Operator" },
    { field: "MFgCode", label: "MFG Code" },
    { field: "PartNo", label: "Part code" },
    { field: "PartDescription", label: "Part Description" },
    { field: "StockPartCode", label: "Stock Part Code" },
    { field: "ClosingQuantity", label: "Closing Stock" },
  ];

  ngOnInit(): void {
    this.loadInventoryMappings();

    this.sharedService.refresh$.subscribe(() => {
      this.loadInventoryMappings();
    });

    this.searchForm = this.fb.group({
      search: [""],
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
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

    this.searchForm.get("search")!.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });

    this.sparesService.getInventoryMappingList().subscribe({
      next: (data) => {
        this.tableData = data;
        this.originalRows = [...data];
        this.filteredRows = [...data];
        this.updatePagedRows();
      },
    });
  }

  applyFilter(searchTerm: string): void {
    searchTerm = searchTerm.toLowerCase();

    const filteredRows = this.originalRows.filter((row) =>
      Object.values(row).some(
        (val) =>
          val != null && val.toString().toLowerCase().includes(searchTerm)
      )
    );

    this.tableData = filteredRows;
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

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.sparesService
        .deleteInventoryMapping(this.pendingDeleteRow.ID)
        .subscribe({
          next: (response) => {
            this.statusMessage =
              response?.messages[0].description ||
              "Inventory mapping deleted successfully.";
            this.statusType =
              response?.response?.messages[0].type === "ERROR"
                ? "error"
                : "success";
            this.loadInventoryMappings();
            this.clearDeletePrompt();
          },
          error: (err) => {
            console.error("Delete failed:", err);
            this.clearDeletePrompt();
          },
        });
    }
  }

  cancelDelete(): void {
    this.clearDeletePrompt();
  }

  loadInventoryMappings(): void {
    this.sparesService.getInventoryMappingList().subscribe({
      next: (data) => {
        this.tableData = data;
        this.originalRows = [...data];
        this.updatePagedRows();
      },
    });
  }

  updatePagedRows(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedRows = this.tableData.slice(startIndex, endIndex);
  }

  toggleRow(index: number): void {
    const StockPartCode = this.tableData[index].StockPartCode;
    const OperatorID = this.tableData[index].OperatorID;
    const SiteId = 4;
    this.expandedRows[index] = !this.expandedRows[index];

    if (
      this.expandedRows[index] &&
      !this.childMappings[StockPartCode] &&
      !this.childMappings[OperatorID] &&
      !this.childMappings[SiteId]
    ) {
      this.sparesService
        .getChildMappings(StockPartCode, OperatorID, SiteId)
        .subscribe((data) => {
          this.childMappings[StockPartCode] = data;
        });
    }
  }

  newMapping() {
    this.router.navigate(["spares/mapping/add"]);
  }

  uploadStock() {
    this.router.navigate(["spares/mapping/upload"]);
  }

  downloadStock(): void {
    this.loading = true;
    this.sparesService.downloadInventory().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "StockMapping.xlsx";
        a.click();
        window.URL.revokeObjectURL(url);
        this.loading = false;
      },
      error: (err) => {
        alert("Failed to download inventory file.");
      },
    });
  }

  // editRow(index: number) {
  //    ;
  //   this.sparesService
  //     .editSpareParts(index)
  //     .pipe()
  //     .subscribe({
  //       next: (data) => {
  //          ;
  //       },
  //       error: (error) => {
  //         this.logger?.error?.(
  //           "Error in editRow",
  //           error,
  //           this.constructor.name,
  //           "editRow"
  //         );
  //       },
  //     });
  // }

  // editRow(index: number) {
  //   this.router.navigate(["spares/mapping/edit", index]);
  // }

  editRow(row: any): void {
    this.router.navigate(["spares/mapping/add"], { queryParams: { id: row } });
  }

  deleteRow(index: number) {
    this.pendingDeleteRow = this.tableData.find((row) => row.ID === index);

    setTimeout(() => {
      if (this.deleteMessageRef && this.deleteMessageRef.nativeElement) {
        const element = this.deleteMessageRef.nativeElement;
        const extraOffset = 300;

        const topPosition =
          element.getBoundingClientRect().top + window.scrollY - extraOffset;

        window.scrollTo({
          top: topPosition,
          behavior: "smooth",
        });
      }
    }, 100);
  }

  clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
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

    const exportData: any[] = [];

    (this.filteredRows || []).forEach((parent) => {
      // Parent row
      const parentRow: any = {};
      visibleColumnKeys.forEach((key) => {
        parentRow[columnLabels[key]] = parent[key];
      });
      exportData.push(parentRow);

      // Child rows (if any)
      const children = this.childMappings[parent.StockPartCode];
      if (children && children.length) {
        children.forEach((child) => {
          exportData.push({
            [columnLabels["Code"]]: "→ " + child.MfgCode,
            [columnLabels["MFgCode"]]: child.RepairMode,
            [columnLabels["PartNo"]]: child.RepairCode,
            [columnLabels["PartDescription"]]: child.Description,
            [columnLabels["StockPartCode"]]: "",
            [columnLabels["ClosingQuantity"]]: "",
          });
        });
      }
    });

    this.excelExportService.exportAsExcelFile(
      exportData,
      "InventoryMappingList"
    );
  }
}
