import { TableColumnSort } from '../models/table-col-sort';

export const LIST_COMPONENT_COLUMNS: TableColumnSort[] = [
  {
    field: 'componentCode',
    label: 'Component Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Name', isSortable: true },
  { field: 'longName', label: 'Long Name', isSortable: true },
  { field: 'status', label: 'Status', isSortable: false },
];
