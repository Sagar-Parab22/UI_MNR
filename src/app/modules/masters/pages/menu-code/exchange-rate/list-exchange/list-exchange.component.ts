import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Observable } from "rxjs";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_EXCHANGE_COLUMNS } from "../../../../table-configs/list-exchange.columns";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-list-exchange",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
  ],
  templateUrl: "./list-exchange.component.html",
  styleUrl: "./list-exchange.component.css",
})
export class ListExchangeComponent {
  exchangeData$ = new Observable<any>();

  canDeleteRow = true;

  filteredRows: any[] = [];

  columns: TableColumnSort[] = LIST_EXCHANGE_COLUMNS;
  masterService = inject(MastersService);

  constructor(private excelExportService: ExcelExportService) {}

  currencyData = [
    {
      Currency: "XOF/CFA Franc",
      showForm: false,
      newRate: null,
      validFrom: "",
      validUntil: "",
      Details: [
        {
          Rate: 1,
          ValidFrom: "01 Jan 01 05:30",
          ValidUntil: "17 May 21 05:30",
          UpdatedOn: "15 Mar 14 11:39",
          UpdatedBy: "adm001",
        },
      ],
    },
  ];

  expandedRows: boolean[] = [];

  toggleRow(index: number) {
    this.expandedRows[index] = !this.expandedRows[index];
  }

  saveRox(row: any) {
    if (row.newRate && row.validFrom && row.validUntil) {
      row.Details.unshift({
        Rate: row.newRate,
        ValidFrom: this.formatDate(row.validFrom),
        ValidUntil: this.formatDate(row.validUntil),
        UpdatedOn: new Date().toLocaleString(),
        UpdatedBy: "admin", // Or fetch from auth
      });

      row.newRate = null;
      row.validFrom = "";
      row.validUntil = "";
      row.showForm = false;
    }
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  ngOnInit(): void {
    this.getExchange();

    this.exchangeData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.cityCode}?`
    );
    if (confirmDelete) {
      // Implement delete logic here
      console.log("Deleting row:", row);
    }
  }

  getExchange() {
    this.exchangeData$ = this.masterService.viewExchange();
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

    this.excelExportService.exportAsExcelFile(filteredData, "ExchangeCodeList");
  }
}
