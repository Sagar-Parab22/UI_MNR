import { TableColumnSort } from '../models/table-col-sort';

export const LIST_REPAIR_STAFF_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'Repair Staff Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Repair Staff Name', isSortable: true },
  { field: 'categoryName', label: 'Staff Category', isSortable: true },
  { field: 'skillLevel', label: 'Staff Skill level', isSortable: true },
  { field: 'isActive', label: 'Status', isSortable: true },
];
