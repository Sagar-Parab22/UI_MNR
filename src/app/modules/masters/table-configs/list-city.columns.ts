import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CITY_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'City Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'City Name', isSortable: true },
  {
    field: 'CountryCode',
    label: 'Country Code',
    isSortable: true,
  },
  { field: 'CountryName', label: 'Country Name', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
  { field: 'CrtDate', label: 'Added On', isSortable: true },
  // { field: 'CrtBy', label: 'Added By', isSortable: true },
];
