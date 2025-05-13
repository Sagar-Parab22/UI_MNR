import { TableColumnSort } from '../models/table-col-sort';

export const LIST_REPAIR_STAFF_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Repair Staff Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Repair Staff Name', isSortable: true },
  { field: 'CategoryName', label: 'Staff Category', isSortable: true },
  { field: 'SkillLevel', label: 'Staff Skill level', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
];
