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
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;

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

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.cityData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.CountryId;
    this.pendingDeleteId = row.ID;
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getCity();
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService.deleteCity(this.pendingDeleteRow.ID).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.CountryId} deleted successfully.`;
          this.getCity();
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

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }

  deleteRow(row: any): void {
    this.pendingDeleteRow = row;
  }

  getCity() {
    const status = this.searchForm.get("status")?.value;
    this.cityData$ = this.masterService.getCityList().pipe(
      map((components: CityResponse[]) => {
        if (status === "Active") {
          return components.filter((comp) => comp.IsActive);
        } else if (status === "InActive") {
          return components.filter((comp) => !comp.IsActive);
        }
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
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, "CityList");
  }
}
