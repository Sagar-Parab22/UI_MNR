import { TableColumnSort } from '../models/table-col-sort';

export const LIST_LOCATION_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'Location Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Name', isSortable: true },
  { field: 'longName', label: 'Long Name', isSortable: true },
  { field: 'isActive', label: 'Status', isSortable: false },
];
