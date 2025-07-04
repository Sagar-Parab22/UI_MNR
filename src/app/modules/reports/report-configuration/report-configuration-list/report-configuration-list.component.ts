import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ExcelExportService } from '../../../../shared/components/export-excel/export-excel.service';
import { TableColumnSort } from '../../../masters/models/table-col-sort';
import { LIST_REPORT_COLUMNS } from '../../table-configs/report.columns';
import { CommonModule } from '@angular/common';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { RecordsPerPageComponent } from '../../../../shared/components/records-per-page/records-per-page.component';
import { SortableTableComponent } from '../../../../shared/components/sortable-table/sortable-table.component';
import { StatusMessageComponent } from '../../../../shared/components/status-message/status-message.component';
import { ReportsService } from '../../services/reports.service';
import { ReportConfigMetadata } from '../../models/report.model';

@Component({
  selector: 'app-report-configuration-list',
  standalone: true,
  imports: [CommonModule,
    FormsModule,
    NzIconModule,
    RecordsPerPageComponent,
    PaginationComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,RouterModule],
  templateUrl: './report-configuration-list.component.html',
  styleUrl: './report-configuration-list.component.css'
})
export class ReportConfigurationListComponent {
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

  reportTypes: string[] = ['Sales', 'Inventory', 'Finance'];
  columns: TableColumnSort[] = LIST_REPORT_COLUMNS;
  constructor(private router: Router) {}

  ngOnInit(): void {

    this.populateReportConfigList();

    this.filterForm = this.fb.group({
      searchTerm: [''],
      reportType: ['All'],  // Default to 'All'
    });
  
    this.originalRows = [
      {
        configId: 1,
        reportName: 'Sales Q1',
        createdBy: 'Admin',
        createdOn: new Date(),
        rdlFilePath: 'path/to/sales_q1.rdl',
      },
      {
        configId: 2,
        reportName: 'Inventory Overview',
        createdBy: 'Manager',
        createdOn: new Date(),
        rdlFilePath: 'path/to/inventory_overview.rdl',
      },
    ];
  
    this.rows = [...this.originalRows];
    this.filteredRows = [...this.originalRows];
  
    this.filterForm.valueChanges.subscribe(() => this.applyFilter());
  
    this.applyFilter(); // apply initially
    this.updatePagedRows();
  }

  populateReportConfigList() {
    this.reportService.getReportConfigList().subscribe((res: ReportConfigMetadata[]) => {
      if (res.length > 0) {
        console.log('res-ConfigList', res)
        this.pagedRows = res;
      }
    })
  }
  

  applyFilter(): void {
    const searchTerm = this.filterForm.get('searchTerm')?.value?.toLowerCase() || '';
    const reportType = this.filterForm.get('reportType')?.value || 'All';
  
    this.rows = this.originalRows.filter((row) => {
      const matchesSearch = Object.values(row).some((val) =>
        val?.toString().toLowerCase().includes(searchTerm)
      );
      const matchesType = reportType === 'All' ? true : row.reportType === reportType;
      return matchesSearch && matchesType;
    });
  
    this.filteredRows = [...this.rows];
    this.currentPage = 1;
    this.updatePagedRows();
  }
  

  onReportChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.filterForm.get("reportType")?.setValue(selectedValue);
    this.applyFilter();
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
    const columnLabels = this.columns.reduce((acc: Record<string, string>, col) => {
      acc[col.field] = col.label;
      return acc;
    }, {});

    const filteredData = this.filteredRows.map((row: any) => {
      const filteredRow: any = {};
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, 'ReportList');
  }

  deleteReport(row: any): void {
    console.log('Delete:', row);
  }

  downloadReport(row: any): void {
    console.log('Download:', row);
  }

  addNewReport(){
    this.router.navigate(["/reports/addConfig"]);
  }
}

