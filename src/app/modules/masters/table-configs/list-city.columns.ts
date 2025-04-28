import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CITY_COLUMNS: TableColumnSort[] = [
  {
    field: 'cityCode',
    label: 'City Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'cityName', label: 'City Name', isSortable: true },
  {
    field: 'countryCode',
    label: 'Country Code',
    isSortable: true,
  },
  { field: 'countryName', label: 'Country Name', isSortable: true },
  { field: 'addedOn', label: 'Added On', isSortable: true },
  { field: 'addedBy', label: 'Added By', isSortable: false },
];
