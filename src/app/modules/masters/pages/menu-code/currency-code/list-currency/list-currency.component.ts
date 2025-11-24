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
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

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
    StatusMessageComponent,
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
      this.getCurrency();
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
          next: (response: any) => {
            let message = response.description || "";
            let type: "success" | "error" = "success";

            if (response.type === "ERROR") {
              message = response.description || "Toggle operation failed.";
              type = "error";
            } else {
              const statusText = this.desiredToggleValue
                ? "Active"
                : "InActive";
              const code = this.pendingToggleRow.Code ?? "Item";

              message = `${code} set to ${statusText} successfully.`;

              if (this.desiredToggleValue) {
                type = "success";
              } else {
                type = "error";
              }
            }

            this.sharedService.setSuccessMessage(message);
            this.sharedService2.setStatusMessage(message, type);
            this.statusMessage = message;
            this.statusType = type;

            this.getCurrency();
            this.clearTogglePrompt();
          },
          error: (err) => {
            // Handle HTTP/Network errors
            const errorMessage =
              err?.error?.description ||
              "A network error occurred during the toggle operation.";
            this.sharedService2.setStatusMessage(errorMessage, "error");
            this.statusMessage = errorMessage;
            this.statusType = "error";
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
