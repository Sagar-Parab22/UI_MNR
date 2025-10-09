import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { map, Observable } from "rxjs";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_COUNTRY_COLUMNS } from "../../../../table-configs/list-country.columns";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";
import { CountryResponse } from "../../../../models/country-code/country.interface";

@Component({
  selector: "app-list-country",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
    ReactiveFormsModule,
  ],
  templateUrl: "./list-country.component.html",
  styleUrl: "./list-country.component.css",
})
export class ListCountryComponent {
  countryData$ = new Observable<any>();
  searchForm: FormGroup;

  canDeleteRow = true;
  successMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;

  columns: TableColumnSort[] = LIST_COUNTRY_COLUMNS;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  fb: FormBuilder = inject(FormBuilder);
  filteredRows: any[] = [];
  pendingToggleRow: any = null;
  desiredToggleValue = false;

  constructor(private excelExportService: ExcelExportService) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      search: [""],
      status: ["All"],
      recordsPerPage: [10],
    });

    this.sharedService.refresh$.subscribe(() => {
      this.getCountry();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.countryData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getCountry();
  }

  // deleteRow(row: any): void {
  //   this.masterService.deleteCountry(row.ID)
  //     .subscribe({
  //       next: (res) => {
  //         this.getCountry();
  //       },
  //       error: (err) => {
  //         console.error('Delete failed:', err);
  //       }
  //     });
  // }

  onToggleRow(evt: { row: any; originalEvent?: Event }): void {
    const row = evt?.row ?? evt;
    this.pendingToggleRow = row;
    this.desiredToggleValue = !row?.IsActive;
  }

  confirmToggle(): void {
    if (this.pendingToggleRow?.ID) {
      this.masterService
        .deleteCountry(this.pendingToggleRow.ID, this.desiredToggleValue)
        .subscribe({
          next: () => {
            this.deleteMessage = `${this.pendingToggleRow.Code} set to ${
              this.desiredToggleValue ? "Active" : "InActive"
            } successfully.`;
            this.getCountry();
            this.clearTogglePrompt();
          },
          error: (err) => {
            console.error("Toggle failed:", err);
            this.clearTogglePrompt();
          },
        });
    }
  }

  cancelToggle(): void {
    this.clearTogglePrompt();
  }

  private clearTogglePrompt(): void {
    this.pendingToggleRow = null;
    this.desiredToggleValue = false;
  }

  getCountry() {
    const status = this.searchForm.get("status")?.value;
    this.countryData$ = this.masterService.viewCountry().pipe(
      map((components: CountryResponse[]) => {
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

    this.excelExportService.exportAsExcelFile(filteredData, "CountryList");
  }
}
