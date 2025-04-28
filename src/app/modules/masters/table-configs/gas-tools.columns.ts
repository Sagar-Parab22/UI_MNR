import { TableColumnSort } from '../models/table-col-sort';

export const GAS_TOOLS_COLUMNS: TableColumnSort[] = [
  { field: 'description', label: 'Description', isSortable: true, isLink: true },
  { field: 'series', label: "N'Series", isSortable: true },
  { field: 'piece', label: "N'Piece", isSortable: true },
  { field: 'roleModels', label: 'Role Models', isSortable: true },
  { field: 'loud', label: 'Loud' },
  { field: 'controlDate', label: 'Control Date', isSortable: true },
  { field: 'purchaseDate', label: 'Purchase Date', isSortable: true }
];

export const GAS_TOOLS_ROW_ACTIONS = {
  showEdit: true,
  showDelete: true
};