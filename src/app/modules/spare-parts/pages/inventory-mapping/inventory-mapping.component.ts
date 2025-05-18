import { CommonModule } from "@angular/common";
import { Component, inject, Injector } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { Router } from "@angular/router";
import { SparesService } from "../../services/spares.service";
import { LoggerService } from "../../../../shared/service/logger.service";
import { LoggerHolder } from "../../../../shared/utils/LogHolder";
import { LogClass } from "../../../../shared/utils/logger";
import { error } from "@ant-design/icons-angular";

@LogClass()
@Component({
  selector: "app-inventory-mapping",
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: "./inventory-mapping.component.html",
  styleUrl: "./inventory-mapping.component.css",
})
export class InventoryMappingComponent extends LoggerHolder {
  tableData: any[];
  expandedRows: { [key: number]: boolean } = {};
  sparesService = inject(SparesService);
  childMappings: { [StockPartCode: string]: any[] } = {};

  constructor(public injector: Injector, private router: Router) {
    super();
  }
  ngOnInit(): void {
    this.loadInventoryMappings();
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

  editRow(index: number)  {
    debugger;
    this.sparesService
      .editSpareParts(index)
      .pipe()
      .subscribe({
        next: (data) => {
          debugger;
        },
        error : (error) =>{
          this.logger?.error?.('Error in editRow', error, this.constructor.name, 'editRow');
        }
      });
  }

  deleteRow(index: Number) {}
}
