import { TableColumnSort } from '../models/table-col-sort';

export const MODE_CODE_SET_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Repair Mode Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Repair Mode Code Name', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
];
