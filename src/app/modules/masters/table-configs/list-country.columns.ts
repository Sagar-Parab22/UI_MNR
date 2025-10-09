import { TableColumnSort } from "../models/table-col-sort";

export const LIST_COUNTRY_COLUMNS: TableColumnSort[] = [
  {
    field: "Code",
    label: "Country Code",
    isSortable: true,
  },
  { field: "Name", label: "Country Name", isSortable: true },
  { field: "CrtDate", label: "Added On", isSortable: true },
  { field: "IsActive", label: "Status", isSortable: true },
  // { field: 'CrtBy', label: 'Added By', isSortable: false },
];
