import { TableColumnSort } from '../models/table-col-sort';

export const LIST_REPAIR_STAFF_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'Repair Staff Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Repair Staff Name', isSortable: true },
  { field: 'category', label: 'Staff Category', isSortable: true },
  { field: 'level', label: 'Staff Skill level', isSortable: true },
  { field: 'status', label: 'Status', isSortable: true },
];
