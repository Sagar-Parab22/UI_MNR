import { TableColumnSort } from '../models/table-col-sort';

export const GAS_TOOLS_COLUMNS: TableColumnSort[] = [
  { field: 'Description', label: 'Description', isSortable: true, isLink: true },
  { field: 'Nsseries', label: "N'Series", isSortable: true },
  { field: 'NPiece', label: "N'Piece", isSortable: true },
  { field: 'RoleModel', label: 'Role Models', isSortable: true },
  { field: 'Loud', label: 'Loud' },
  { field: 'ControlDate', label: 'Control Date', isSortable: true },
  { field: 'DateOfPurchase', label: 'Purchase Date', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true }
];

export const GAS_TOOLS_ROW_ACTIONS = {
  showEdit: true,
  showDelete: true
};