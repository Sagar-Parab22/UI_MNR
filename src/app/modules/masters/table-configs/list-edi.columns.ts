import { TableColumnSort } from '../models/table-col-sort';

export const LIST_EDI_COLUMNS: TableColumnSort[] = [
  {
    field: 'EDITypeID',
    label: 'EDI Type',
    isSortable: true,
    isLink: true,
  },
  { field: 'Frequency', label: 'Frequency', isSortable: true },
  { field: 'ToAddress', label: 'To Address', isSortable: true },
  { field: 'OperatorGeoCode', label: 'Operator Geo Code', isSortable: true },
  { field: 'Status', label: 'Status', isSortable: true },
];
