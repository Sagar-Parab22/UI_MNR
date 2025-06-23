import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ERROR_LOG_COLUMNS } from "../../../table-configs/error-log.columns";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Observable, of } from "rxjs";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { LogsService } from "../../../services/logs.service";

@Component({
  selector: "app-error-log",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzIconModule,
    SortableTableComponent,
  ],
  templateUrl: "./error-log.component.html",
  styleUrl: "./error-log.component.css",
})
export class ErrorLogComponent {
  errorLogForm: FormGroup;

  tableOptions = ["Request Event", "Error Event", "Login Event"];
  errorLogsData$ = new Observable<any>();
  logs: any[] = [];
  columns: TableColumnSort[] = ERROR_LOG_COLUMNS;
  logsService = inject(LogsService);

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    const today = new Date();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(today.getDate() - 7);

    this.errorLogForm = this.fb.group(
      {
        fromDate: [oneWeekAgo.toISOString().substring(0, 10)],
        toDate: [today.toISOString().substring(0, 10)],
        search: [""],
      },
      { validators: this.validateDateRange }
    );
    // this.getTableName();
    this.getErrorLogs();
  }
  get fromDate(): string {
    return this.errorLogForm.get("fromDate")?.value + "T00:00:00";
  }

  get toDate(): string {
    return this.errorLogForm.get("toDate")?.value + "T23:59:59";
  }

  validateDateRange(group: FormGroup) {
    const from = group.get("fromDate")?.value;
    const to = group.get("toDate")?.value;

    if (from && to && new Date(from) > new Date(to)) {
      return { dateRangeInvalid: true };
    }

    return null;
  }

  getErrorLogs(): void {
    this.logsService.getErrorLog(this.fromDate, this.toDate).subscribe({
      next: (data) => {
        this.errorLogsData$ = of(data);
      },
      error: (err) => {
        console.error("Error fetching logs:", err);
      },
    });
  }

  applyFilter(): void {
    const fromDate = this.errorLogForm.get("fromDate")?.value;
    const toDate = this.errorLogForm.get("toDate")?.value;

    if (!fromDate || !toDate) {
      console.warn("Date range is incomplete");
      return;
    }

    const from = fromDate + "T00:00:00";
    const to = toDate + "T23:59:59";

    this.logsService.getErrorLog(from, to).subscribe({
      next: (data) => {
        this.logs = data;
        this.errorLogsData$ = of(data);
      },
      error: (err) => {
        console.error("Error filtering logs", err);
      },
    });
  }

  exportToExcel(): void {
    const visibleColumnKeys = this.columns.map((col) => col.field);
    const columnLabels = this.columns.reduce((acc, col) => {
      acc[col.field] = col.label;
      return acc;
    }, {} as Record<string, string>);

    this.errorLogsData$.subscribe((data: any[]) => {
      const formattedData = data.map((row) => {
        const formattedRow: any = {};
        visibleColumnKeys.forEach((key) => {
          formattedRow[columnLabels[key]] = row[key];
        });
        return formattedRow;
      });

      this.excelExportService.exportAsExcelFile(formattedData, "ErrorLogList");
    });
  }
}
