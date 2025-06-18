import { Component } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ERROR_LOG_COLUMNS } from "../../../table-configs/error-log.columns";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { of } from "rxjs";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";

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

  columns: TableColumnSort[] = ERROR_LOG_COLUMNS;

  errorLogsData$ = of([
    {
      timestamp: "29-05-2025, 3:35:24 PM",
      message: "NullReferenceException in EventProcessor",
      stackTrace:
        "at EventProcessor.ProcessEvent(Event e) in Processor.cs:line 45",
      page: "/events/view",
    },
    {
      timestamp: "29-05-2025, 4:15:10 PM",
      message: "Failed to load user profile",
      stackTrace: "at UserService.LoadProfile() in UserService.cs:line 102",
      page: "/users/profile",
    },
  ]);

  constructor(
    private fb: FormBuilder,
    private excelExportService: ExcelExportService
  ) {
    this.errorLogForm = this.fb.group({
      tableName: [""],
      fromDate: [""],
      toDate: [""],
      search: [""],
    });
  }

  applyFilter(): void {
    const formData = this.errorLogForm.value;
    console.log("Apply Filter:", formData);
    // Use this to trigger a filter (API or client-side) in a real implementation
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
