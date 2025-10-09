import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { map, Observable } from "rxjs";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_CURRENCY_COLUMNS } from "../../../../table-configs/list-currency.columns";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";
import { CurrencyResponse } from "../../../../models/currency/currency.interface";

@Component({
  selector: "app-list-currency",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
    ReactiveFormsModule,
  ],
  templateUrl: "./list-currency.component.html",
  styleUrl: "./list-currency.component.css",
})
export class ListCurrencyComponent {
  currencyData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  searchForm: FormGroup;
  columns: TableColumnSort[] = LIST_CURRENCY_COLUMNS;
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
    });

    this.sharedService.refresh$.subscribe(() => {
      this.getCurrency();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.currencyData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getCurrency();
  }

  onToggleRow(evt: { row: any; originalEvent?: Event }): void {
    const row = evt?.row ?? evt;
    this.pendingToggleRow = row;
    this.desiredToggleValue = !row?.IsActive;
  }

  confirmToggle(): void {
    if (this.pendingToggleRow?.ID) {
      this.masterService
        .deleteCurrency(this.pendingToggleRow.ID, this.desiredToggleValue)
        .subscribe({
          next: () => {
            this.sharedService.setSuccessMessage(
              `${
                this.pendingToggleRow.Code ?? this.pendingToggleRow.Code
              } set to ${
                this.desiredToggleValue ? "Active" : "InActive"
              } successfully.`
            );
            this.getCurrency();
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

  // deleteRow(row: any): void {
  //   this.masterService.deleteCurrency(row.ID)
  //     .subscribe({
  //       next: (res) => {
  //         this.getCurrency();
  //       },
  //       error: (err) => {
  //         console.error('Delete failed:', err);
  //       }
  //     });
  // }

  getCurrency() {
    const status = this.searchForm.get("status")?.value;
    this.currencyData$ = this.masterService.viewCurrency().pipe(
      map((components: CurrencyResponse[]) => {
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

    this.excelExportService.exportAsExcelFile(filteredData, "CurrencyList");
  }
}
