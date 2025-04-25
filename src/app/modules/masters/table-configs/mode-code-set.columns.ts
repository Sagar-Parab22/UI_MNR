import { TableColumnSort } from '../models/table-col-sort';

export const MODE_CODE_SET_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'Repair Mode Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Repair Mode Code Name', isSortable: true },
  { field: 'status', label: 'Status', isSortable: true },
];
