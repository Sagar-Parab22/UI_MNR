import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ExcelExportService } from "../../../../shared/components/export-excel/export-excel.service";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../shared/components/records-per-page/records-per-page.component";
import { SortableTableComponent } from "../../../../shared/components/sortable-table/sortable-table.component";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";
import { TableColumnSort } from "../../../masters/models/table-col-sort";
import { LIST_REPORT_COLUMNS } from "../../table-configs/report.columns";
import { ReportsService } from "../../services/reports.service";
import { ReportQueueItem } from "../../models/report.model";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-report-list",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    RecordsPerPageComponent,
    PaginationComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
    RouterModule,
  ],
  templateUrl: "./report-list.component.html",
  styleUrl: "./report-list.component.css",
})
export class ReportListComponent implements OnInit {
  fb: FormBuilder = inject(FormBuilder);
  excelExportService = inject(ExcelExportService);

  rows: any[] = [];
  pagedRows: ReportQueueItem[] = [];
  originalRows: any[] = [];
  filteredRows: any[] = [];
  filterForm!: FormGroup;

  pageSize = 10;
  currentPage = 1;
  reportId: number = 0;
  editFlag = false;
  addReportBtnText = "Create Report";
  reportTypes: any[] = [];
  columns: TableColumnSort[] = LIST_REPORT_COLUMNS;
  reportService = inject(ReportsService);
  route = inject(ActivatedRoute);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  isSubmitting: boolean = false;
  sharedService2 = inject(SharedDataService2);
  constructor(private router: Router) {}

  ngOnInit(): void {
    this.filterForm = this.fb.group({
      searchTerm: [""],
      reportType: ["All"],
    });

    this.filterForm.get("searchTerm")!.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });

    this.populateReportList();

    this.rows = [...this.originalRows];
    this.filteredRows = [...this.originalRows];

    this.filterForm.valueChanges.subscribe(() => this.applyFilter());

    this.applyFilter();
    this.updatePagedRows();
    this.getReportTypes();

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null); // Clear it from service too
        }, 5000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });
  }

  getReportTypes() {
    this.reportService.getReportConfigList().subscribe((response: any) => {
      this.reportTypes = response;
    });
  }
  populateReportList() {
    this.reportService
      .getReportList()
      .subscribe((response: ReportQueueItem[]) => {
        console.log(response);
        this.pagedRows = response;
        this.rows = response;
        this.originalRows = [...this.rows];
        this.filteredRows = [...this.rows];
        this.applyFilter();
      });
  }

  applyFilter(value?: string): void {
    const searchTerm =
      this.filterForm.get("searchTerm")?.value?.toLowerCase() || "";
    const reportType = this.filterForm.get("reportType")?.value || "All";

    this.rows = this.originalRows.filter((row) => {
      const matchesSearch = Object.values(row).some((val) =>
        val?.toString().toLowerCase().includes(searchTerm)
      );
      const matchesType =
        reportType === "All" ? true : row.ReportType === reportType;
      return matchesSearch && matchesType;
    });

    this.filteredRows = [...this.rows];
    this.currentPage = 1;
    this.updatePagedRows();
  }

  onPageChanged(page: number): void {
    this.currentPage = page;
    this.updatePagedRows();
  }

  onPageSizeChanged(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  updatePagedRows(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedRows = this.rows.slice(startIndex, endIndex);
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

    const filteredData = this.filteredRows.map((row: any) => {
      const filteredRow: any = {};
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      console.log(`Nm filteredData`, filteredRow);

      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, "ReportList");
  }

  deleteReport(row: any): void {
    console.log("Delete:", row);
  }

  downloadReport(row: any): void {
    console.log("Download:", row);
    this.reportService
      .downloadReport(String(row.ID))
      .subscribe((response: ArrayBuffer) => {
        console.log("byte response", response);
        if (row.ReportFiletype === "PDF") {
          this.downloadFileFromByteArray(
            response,
            row.ReportQueueName + ".pdf",
            "application/pdf"
          );
        } else {
          this.downloadFileFromByteArray(
            response,
            row.ReportQueueName + ".xls",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
          );
        }
      });
  }

  addNewReport() {
    this.router.navigate(["/reports/add"]);
  }

  downloadFileFromByteArray(
    byteArray: ArrayBuffer,
    fileName: string,
    fileType: string
  ): void {
    const blob = new Blob([byteArray], { type: fileType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  onReportChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.filterForm.get("reportType")?.setValue(selectedValue);
    this.fetchReportTypes();
  }

  fetchReportTypes() {
    const reportTypes = this.filterForm.get("reportType")?.value;
    let filterData = this.originalRows;
    if (reportTypes && reportTypes !== "All" && reportTypes !== "") {
      filterData = this.originalRows.filter((item) => {
        return (
          (item.ReportName ?? "").toString().toLowerCase().trim() ===
          reportTypes.toString().toLowerCase().trim()
        );
      });
    }
    this.pagedRows = filterData;
  }
}
