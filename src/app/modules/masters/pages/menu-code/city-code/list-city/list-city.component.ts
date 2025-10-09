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

  constructor(private excelExportService: ExcelExportService) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      search: [""],
      status: ["All"],
    });

    this.sharedService.refresh$.subscribe(() => {
      this.getCity();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;
      if (message)
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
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
        next: () => {
          this.sharedService.setSuccessMessage(
            `${
              this.pendingToggleRow.Code ?? this.pendingToggleRow.Code
            } set to ${
              this.desiredToggleValue ? "Active" : "InActive"
            } successfully.`
          );
          this.getCity();
          this.clearTogglePrompt();
        },
        error: (err) => {
          console.error("Toggle failed:", err);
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
