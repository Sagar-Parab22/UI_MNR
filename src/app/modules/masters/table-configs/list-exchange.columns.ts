import { TableColumnSort } from '../models/table-col-sort';

export const LIST_EXCHANGE_COLUMNS: TableColumnSort[] = [
  {
    field: 'CurrencyName',
    label: 'Currency',
    isSortable: true,
    isLink: true,
  },
  { field: 'IsInvoice', label: 'Is Invoice', isSortable: true },
  { field: 'IsTariff', label: 'Is Tarif', isSortable: true },
];
