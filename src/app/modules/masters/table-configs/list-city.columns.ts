import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CITY_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'City Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'City Name', isSortable: true },
  {
    field: 'countryID',
    label: 'Country Code',
    isSortable: true,
  },
  { field: 'countryName', label: 'Country Name', isSortable: true },
  { field: 'addedOn', label: 'Added On', isSortable: true },
  { field: 'addedBy', label: 'Added By', isSortable: false },
];
