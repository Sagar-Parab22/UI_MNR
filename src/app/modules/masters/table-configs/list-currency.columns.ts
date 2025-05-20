import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CURRENCY_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Currency Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Currency Name', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
  { field: 'CrtDate', label: 'Added On', isSortable: true },
  // { field: 'CrtByTokenID', label: 'Added By', isSortable: true },
];
