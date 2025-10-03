import { Component, inject, OnInit, OnDestroy } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { ExcelExportService } from "../../../../shared/components/export-excel/export-excel.service";
import { TableColumnSort } from "../../../masters/models/table-col-sort";
import {
  LIST_REPORT_COLUMNS,
  LIST_REPORT_CONFIGURATION_COLUMNS,
} from "../../table-configs/report.columns";
import { CommonModule } from "@angular/common";
import { NzIconModule } from "ng-zorro-antd/icon";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../shared/components/records-per-page/records-per-page.component";
import { SortableTableComponent } from "../../../../shared/components/sortable-table/sortable-table.component";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";
import { ReportsService } from "../../services/reports.service";
import { ReportConfigMetadata } from "../../models/report.model";
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from "rxjs";

@Component({
  selector: "app-report-configuration-list",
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
  templateUrl: "./report-configuration-list.component.html",
  styleUrl: "./report-configuration-list.component.css",
})
export class ReportConfigurationListComponent implements OnInit, OnDestroy {
  fb: FormBuilder = inject(FormBuilder);
  excelExportService = inject(ExcelExportService);

  rows: any[] = [];
  pagedRows: ReportConfigMetadata[] = [];
  originalRows: any[] = [];
  filteredRows: any[] = [];
  filterForm!: FormGroup;
  reportService = inject(ReportsService);

  pageSize = 10;
  currentPage = 1;

  reportTypes: any[] = [];
  columns: TableColumnSort[] = LIST_REPORT_CONFIGURATION_COLUMNS;

  private destroy$ = new Subject<void>();
  private searchSubject = new Subject<string>();

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.initializeForm();
    this.setupSearchDebouncing();
    this.populateReportConfigList();
    this.getReportTypes();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  getReportTypes() {
    this.reportService.getReportConfigList().subscribe((response: any) => {
      this.reportTypes = response;
    });
  }
  private initializeForm(): void {
    this.filterForm = this.fb.group({
      searchTerm: [""],
      reportType: ["All"],
    });

    // Listen to form changes
    this.filterForm.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.applyFilter();
      });
  }

  private setupSearchDebouncing(): void {
    this.searchSubject
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe((searchTerm) => {
        this.applyFilter(searchTerm);
      });
  }

  populateReportConfigList() {
    this.reportService.getReportConfigList().subscribe({
      next: (res: ReportConfigMetadata[]) => {
        if (res && res.length > 0) {
          console.log("res-ConfigList", res);
          this.originalRows = [...res];
          this.rows = [...res];
          this.filteredRows = [...res];
        } else {
          this.originalRows = [];
          this.rows = [];
          this.filteredRows = [];
        }
        this.applyFilter();
      },
      error: (error) => {
        console.error("Error fetching report config list:", error);
        this.originalRows = [];
        this.rows = [];
        this.filteredRows = [];
      },
    });
  }

  onSearchInput(event: Event): void {
    const searchTerm = (event.target as HTMLInputElement).value;
    this.searchSubject.next(searchTerm);
  }

  clearSearch(): void {
    this.filterForm.get("searchTerm")?.setValue("");
    this.applyFilter("");
  }

  applyFilter(searchTerm?: string): void {
    const term =
      searchTerm ||
      this.filterForm.get("searchTerm")?.value?.toLowerCase() ||
      "";
    const reportType = this.filterForm.get("reportType")?.value || "All";

    // First filter by report type
    let typeFilteredData = this.originalRows;
    if (reportType && reportType !== "All" && reportType !== "") {
      typeFilteredData = this.originalRows.filter((item) => {
        return (
          (item.ReportType ?? "").toString().toLowerCase().trim() ===
          reportType.toString().toLowerCase().trim()
        );
      });
    }

    // Then filter by search term
    this.rows = typeFilteredData.filter((row) => {
      // Search in specific fields that make sense for searching
      const searchableFields = [
        row.Name || "",
        row.ReportType || "",
        row.CrtByTokenID || "",
        row.RdlFilePath || "",
      ];

      const matchesSearch = searchableFields.some((field) =>
        field.toString().toLowerCase().includes(term)
      );

      return matchesSearch;
    });

    this.filteredRows = [...this.rows];
    this.currentPage = 1;
    this.updatePagedRows();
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
          (item.Name ?? "").toString().toLowerCase().trim() ===
          reportTypes.toString().toLowerCase().trim()
        );
      });
    }
    this.rows = filterData;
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
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, "ReportList");
  }

  deleteReport(row: any): void {
    // Implementation for deleting report
    console.log("Delete:", row);
  }

  downloadReport(row: any): void {
    console.log("Download:", row);
  }

  addNewReport() {
    this.router.navigate(["/reports/addConfig"]);
  }
}
