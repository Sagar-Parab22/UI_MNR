import { TableColumnSort } from '../models/table-col-sort';

export const LIST_COMPONENT_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Component Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Name', isSortable: true },
  { field: 'LongName', label: 'Long Name', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
];
