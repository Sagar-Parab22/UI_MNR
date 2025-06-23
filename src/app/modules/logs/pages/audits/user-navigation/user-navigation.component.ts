import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { USER_NAVIGATION_LOG_COLUMNS } from "../../../table-configs/user-navigation-log.columns";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { Observable, of } from "rxjs";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { LogsService } from "../../../services/logs.service";

@Component({
  selector: "app-user-navigation",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzIconModule,
    SortableTableComponent,
  ],
  templateUrl: "./user-navigation.component.html",
  styleUrl: "./user-navigation.component.css",
})
export class UserNavigationComponent {
  userNavigationLogForm: FormGroup;
  canEditRow = true;
  logs: any[] = [];

  columns: TableColumnSort[] = USER_NAVIGATION_LOG_COLUMNS;
  logsService = inject(LogsService);
  userNavigationLogsData$ = new Observable<any>();

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    const today = new Date();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(today.getDate() - 7);

    this.userNavigationLogForm = this.fb.group(
      {
        user: [""],
        fromDate: [oneWeekAgo.toISOString().substring(0, 10)],
        toDate: [today.toISOString().substring(0, 10)],
        search: [""],
      },
      { validators: this.validateDateRange }
    );
    this.logsService.getUserList();
    this.getUserNavigation();
  }

  get fromDate(): string {
    return this.userNavigationLogForm.get("fromDate")?.value + "T00:00:00";
  }

  get toDate(): string {
    return this.userNavigationLogForm.get("toDate")?.value + "T23:59:59";
  }
  validateDateRange(group: FormGroup) {
    const from = group.get("fromDate")?.value;
    const to = group.get("toDate")?.value;

    if (from && to && new Date(from) > new Date(to)) {
      return { dateRangeInvalid: true };
    }

    return null;
  }

  getUserNavigation(): void {
    this.logsService.getUserNavigation(this.fromDate, this.toDate).subscribe({
      next: (data) => {
        this.logs = data;
        this.userNavigationLogsData$ = of(data);
        console.log("Fetched Logs:", this.logs);
      },
      error: (err) => {
        console.error("Error fetching logs", err);
      },
    });
  }

  editRow(row: any): void {
    console.log("Edit Row:", row);
  }

  applyFilter(): void {
    const fromDate = this.userNavigationLogForm.get("fromDate")?.value;
    const toDate = this.userNavigationLogForm.get("toDate")?.value;

    if (!fromDate || !toDate) {
      console.warn("Date range is incomplete");
      return;
    }

    const from = fromDate + "T00:00:00";
    const to = toDate + "T23:59:59";

    this.logsService.getUserNavigation(from, to).subscribe({
      next: (data) => {
        this.logs = data;
        this.userNavigationLogsData$ = of(data);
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

    this.userNavigationLogsData$.subscribe((data: any[]) => {
      const filtered = data.map((row) => {
        const formatted: any = {};
        visibleColumnKeys.forEach((key) => {
          formatted[columnLabels[key]] = row[key];
        });
        return formatted;
      });

      this.excelExportService.exportAsExcelFile(filtered, "AuditLogList");
    });
  }
}
