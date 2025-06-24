import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Observable, of } from "rxjs";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { AUDIT_LOG_COLUMNS } from "../../../table-configs/audit-log.columns";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { LogsService } from "../../../services/logs.service";

@Component({
  selector: "app-audit-log",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzIconModule,
    SortableTableComponent,
  ],
  templateUrl: "./audit-log.component.html",
  styleUrl: "./audit-log.component.css",
})
export class AuditLogComponent {
  auditLogForm: FormGroup;

  columns: TableColumnSort[] = AUDIT_LOG_COLUMNS;
  auditLogsData$ = new Observable<any>();
  logsService = inject(LogsService);
  logs: any[] = [];
  userDetails: any;

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    const today = new Date();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(today.getDate() - 7);

    this.auditLogForm = this.fb.group(
      {
        tableName: [""],
        fromDate: [oneWeekAgo.toISOString().substring(0, 10)],
        toDate: [today.toISOString().substring(0, 10)],
        search: [""],
      },
      { validators: this.validateDateRange }
    );
    // this.getTableName();
    this.getAuditLogs();
    this.getTableName();
  }

  // getTableName(): void {
  //   this.logsService.getTableName().subscribe({
  //     next: (data) => {
  //       this.tableOptions = data;
  //     },
  //     error: (err) => {
  //       console.error("Error fetching logs:", err);
  //     },
  //   });
  // }

  getTableName() {
    this.logsService.getTableName();
  }

  get fromDate(): string {
    return this.auditLogForm.get("fromDate")?.value + "T00:00:00";
  }

  get toDate(): string {
    return this.auditLogForm.get("toDate")?.value + "T23:59:59";
  }

  get tableName(): string {
    return this.auditLogForm.value.tableName;
  }

  onTableChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.auditLogForm.get("tableName")?.setValue(selectedValue);
    this.getAuditLogs();
  }

  get userName(): string {
    debugger;
    this.userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    return this.userDetails?.UserName || "N/A";
  }

  private transformLogs(logs: any[]): any[] {
    return logs.map((log) => ({
      ...log,
      ChangedBy: this.userName,
    }));
  }

  getAuditLogs(): void {
    this.logsService
      .getAuditLog(this.tableName, this.fromDate, this.toDate)
      .subscribe({
        next: (data) => {
          const transformed = this.transformLogs(data);
          this.auditLogsData$ = of(transformed);
        },
        error: (err) => {
          console.error("Error fetching logs:", err);
        },
      });
  }

  validateDateRange(group: FormGroup) {
    const from = group.get("fromDate")?.value;
    const to = group.get("toDate")?.value;

    if (from && to && new Date(from) > new Date(to)) {
      return { dateRangeInvalid: true };
    }

    return null;
  }

  applyFilter(): void {
    const from = this.fromDate;
    const to = this.toDate;
    const tableName = this.auditLogForm.value.tableName;

    this.logsService.getAuditLog(tableName, from, to).subscribe({
      next: (data) => {
        const transformed = this.transformLogs(data);
        this.logs = data;
        this.auditLogsData$ = of(transformed);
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

    this.auditLogsData$.subscribe((data: any[]) => {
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
