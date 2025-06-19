import { Component } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { of } from "rxjs";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { AUDIT_LOG_COLUMNS } from "../../../table-configs/audit-log.columns";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";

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

  tableOptions = ["Request Event", "Error Event", "Login Event"];

  columns: TableColumnSort[] = AUDIT_LOG_COLUMNS;

  auditLogsData$ = of([
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "IsActive",
      newValue: "",
      oldValue: "TEST1",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "MdbByTokenID",
      newValue: "",
      oldValue: "",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "TypeID",
      newValue: "",
      oldValue: "0",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "EventDataID",
      newValue: "",
      oldValue: "1541",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "VoucherCustomerID",
      newValue: "",
      oldValue: "0",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
    {
      table: "Request Event",
      operation: "DELETE",
      keyValue: "Deleted ID: 1938",
      column: "ID",
      newValue: "",
      oldValue: "1938",
      changedAt: "29-05-2025, 3:35:24 PM",
      changedBy: "admin@logstarexp.com",
    },
  ]);

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    this.auditLogForm = this.fb.group({
      tableName: [""],
      fromDate: [""],
      toDate: [""],
      search: [""],
    });
  }

  applyFilter(): void {
    const formData = this.auditLogForm.value;
    console.log("Apply Filter:", formData);
    // Call your service and reassign `auditLogsData$` as per `tableName`, `fromDate`, `toDate`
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
