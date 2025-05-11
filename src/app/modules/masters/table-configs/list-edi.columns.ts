import { TableColumnSort } from '../models/table-col-sort';

export const LIST_EDI_COLUMNS: TableColumnSort[] = [
  {
    field: 'ediType',
    label: 'EDI Type',
    isSortable: true,
    isLink: true,
  },
  { field: 'frequency', label: 'Frequency', isSortable: true },
  { field: 'toAddress', label: 'To Address', isSortable: true },
  { field: 'operatorGeoCode', label: 'Operator Geo Code', isSortable: true },
  { field: 'status', label: 'Status', isSortable: true },
];
