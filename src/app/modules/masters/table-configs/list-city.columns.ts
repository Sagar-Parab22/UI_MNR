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
  { field: 'country', label: 'Country Name', isSortable: true },
  { field: 'isActive', label: 'Status', isSortable: true },
  { field: 'crtDate', label: 'Added On', isSortable: true },
  { field: 'crtByTokenID', label: 'Added By', isSortable: true },
];
