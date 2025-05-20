import { CommonModule } from "@angular/common";
import { Component, inject, Injector } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Router } from "@angular/router";
import { SparesService } from "../../services/spares.service";
import { LogClass } from "../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { SharedDataService } from "../../../../shared/service/shared-data.service";

@LogClass()
@Component({
  selector: "app-inventory-mapping",
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: "./inventory-mapping.component.html",
  styleUrl: "./inventory-mapping.component.css",
})
export class InventoryMappingComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  
  tableData: any[];
  expandedRows: { [key: number]: boolean } = {};
  sparesService = inject(SparesService);
  childMappings: { [StockPartCode: string]: any[] } = {};
  successMessage: string | null = null;
  sharedService = inject(SharedDataService);



  constructor(public inject: Injector, private router: Router) {
    super(inject);
  }
  ngOnInit(): void {
    this.loadInventoryMappings();

    this.sharedService.refresh$.subscribe(() => {
      this.loadInventoryMappings();
    });

    this.sharedService.successMessage$.subscribe(message => {
      this.successMessage = message;
  
      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });
  }

  loadInventoryMappings(): void {
    this.sparesService.getInventoryMappingList().subscribe({
      next: (data) => {
        this.tableData = data;
      },
    });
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
    debugger;
    this.sparesService.downloadInventory().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "StockMapping.xlsx";
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        alert("Failed to download inventory file.");
      },
    });
  }

  // editRow(index: number) {
  //   debugger;
  //   this.sparesService
  //     .editSpareParts(index)
  //     .pipe()
  //     .subscribe({
  //       next: (data) => {
  //         debugger;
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
    debugger
    this.router.navigate(['spares/mapping/add'], { queryParams: { id: row } });

  }

  deleteRow(index: Number) {}
}
