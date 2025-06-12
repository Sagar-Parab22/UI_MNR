import { TableColumnSort } from "../../../shared/components/sortable-table/sortable-table.component";

export const LIST_REPORT_COLUMNS: TableColumnSort[] = [
  { field: 'reportId', label: 'Report ID', isSortable: true },
  { field: 'reportName', label: 'Report Name', isSortable: true },
  { field: 'reportType', label: 'Report Type', isSortable: true },
  { field: 'fileType', label: 'Report File Type', isSortable: true },
  { field: 'downloads', label: 'No. of Downloads', isSortable: true },
  { field: 'createdBy', label: 'Created By', isSortable: true },
  { field: 'createdOn', label: 'Created On', isSortable: true },
];