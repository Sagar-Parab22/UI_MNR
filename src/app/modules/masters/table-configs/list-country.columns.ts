import { TableColumnSort } from '../models/table-col-sort';

export const LIST_COUNTRY_COLUMNS: TableColumnSort[] = [
  {
    field: 'countryCode',
    label: 'Country Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'countryName', label: 'Country Name', isSortable: true },
  { field: 'addedOn', label: 'Added On', isSortable: true },
  { field: 'addedBy', label: 'Added By', isSortable: false },
];
