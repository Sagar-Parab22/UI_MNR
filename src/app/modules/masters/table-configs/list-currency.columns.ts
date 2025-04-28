import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CURRENCY_COLUMNS: TableColumnSort[] = [
  {
    field: 'currencyCode',
    label: 'Currency Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'currencyName', label: 'Currency Name', isSortable: true },
  { field: 'addedOn', label: 'Added On', isSortable: true },
  { field: 'addedBy', label: 'Added By', isSortable: false },
];
