import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { map, Observable } from "rxjs";
import {
  SortableTableComponent,
  TableColumnSort,
} from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { MastersService } from "../../../../services/masters.service";
import { LIST_CITY_COLUMNS } from "../../../../table-configs/list-city.columns";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";
import { CityResponse } from "../../../../models/city-code/city.interface";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-list-city",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./list-city.component.html",
  styleUrl: "./list-city.component.css",
})
export class ListCityComponent {
  cityData$ = new Observable<any>();
  searchForm: FormGroup;

  canEditRow = true;
  canDeleteRow = true;
  fb: FormBuilder = inject(FormBuilder);
  filteredRows: any[] = [];

  columns: TableColumnSort[] = LIST_CITY_COLUMNS;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  successMessage: string | null = null;

  pendingToggleRow: any = null;
  desiredToggleValue = false;
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  constructor(private excelExportService: ExcelExportService) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      search: [""],
      status: ["All"],
    });

    this.sharedService.refresh$.subscribe(() => {
      this.getCity();
    });

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null);
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });

    this.cityData$.subscribe((data) => (this.filteredRows = data));
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getCity();
  }

  onToggleRow(evt: { row: any; originalEvent?: Event }): void {
    const row = evt?.row ?? evt;
    this.pendingToggleRow = row;
    this.desiredToggleValue = !row?.IsActive;
  }

  confirmToggle(): void {
    if (!this.pendingToggleRow?.ID) return;

    this.masterService
      .deleteCity(this.pendingToggleRow.ID, this.desiredToggleValue)
      .subscribe({
        next: (response: any) => {
          let message: string;
          let type: "success" | "error" = "success";
          if (response.type === "ERROR") {
            message =
              response.description || "City status toggle operation failed.";
            type = "error";
          } else {
            const statusText = this.desiredToggleValue ? "Active" : "InActive";
            const code = this.pendingToggleRow.Code ?? "City";

            message = `${code} set to ${statusText} successfully.`;
            if (this.desiredToggleValue) {
              type = "success";
            } else {
              type = "error";
            }
          }
          if (type === "success") {
            this.sharedService.setSuccessMessage(message);
          }
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.getCity();
          this.clearTogglePrompt();
        },
        error: (err) => {
          const errorMessage =
            err?.error?.description ||
            "A network error occurred during the City status toggle operation.";
          this.sharedService2.setStatusMessage(errorMessage, "error");
          this.statusMessage = errorMessage;
          this.statusType = "error";

          this.clearTogglePrompt();
        },
      });
  }

  cancelToggle(): void {
    this.clearTogglePrompt();
  }

  private clearTogglePrompt(): void {
    this.pendingToggleRow = null;
    this.desiredToggleValue = false;
  }

  getCity() {
    const status = this.searchForm.get("status")?.value;
    this.cityData$ = this.masterService.getCityList().pipe(
      map((components: CityResponse[]) => {
        if (status === "Active") return components.filter((c) => c.IsActive);
        if (status === "InActive") return components.filter((c) => !c.IsActive);
        return components;
      })
    );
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
      visibleColumnKeys.forEach(
        (key) => (filteredRow[columnLabels[key]] = row[key])
      );
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, "CityList");
  }
}
