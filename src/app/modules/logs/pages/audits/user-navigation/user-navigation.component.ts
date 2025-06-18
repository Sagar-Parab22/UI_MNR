import { Component } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { USER_NAVIGATION_LOG_COLUMNS } from "../../../table-configs/user-navigation-log.columns";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { of } from "rxjs";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";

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

  userOptions = ["admin@logstarexp.com", "user@logstarexp.com"];

  columns: TableColumnSort[] = USER_NAVIGATION_LOG_COLUMNS;

  userNavigationLogsData$ = of([
    {
      user: "admin@logstarexp.com",
      pageUrl: "/dashboard",
      timeStamp: "29-05-2025, 3:35:24 PM",
      ip: "192.168.1.1",
    },
    {
      user: "admin@logstarexp.com",
      pageUrl: "/settings",
      timeStamp: "29-05-2025, 3:40:10 PM",
      ip: "192.168.1.2",
    },
    {
      user: "john.doe@example.com",
      pageUrl: "/logs",
      timeStamp: "30-05-2025, 10:15:45 AM",
      ip: "192.168.1.3",
    },
  ]);

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    this.userNavigationLogForm = this.fb.group({
      user: [""],
      fromDate: [""],
      toDate: [""],
      search: [""],
    });
  }

  editRow(row: any): void {
    console.log("Edit Row:", row);
  }

  applyFilter(): void {
    const formData = this.userNavigationLogForm.value;
    console.log("Apply Filter:", formData);
    // Call your service and reassign `auditLogsData$` as per `tableName`, `fromDate`, `toDate`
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
