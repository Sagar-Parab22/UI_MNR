import { TableColumnSort } from '../models/table-col-sort';

export const LIST_LOCATION_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Location Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Name', isSortable: true },
  { field: 'LongName', label: 'Long Name', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: false },
];
