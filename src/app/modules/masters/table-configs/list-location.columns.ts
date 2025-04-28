import { TableColumnSort } from '../models/table-col-sort';

export const LIST_LOCATION_COLUMNS: TableColumnSort[] = [
  {
    field: 'locationCode',
    label: 'Location Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Name', isSortable: true },
  { field: 'longName', label: 'Long Name', isSortable: true },
  { field: 'status', label: 'Status', isSortable: false },
];
