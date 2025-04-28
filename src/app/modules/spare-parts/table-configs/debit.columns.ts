import { TableColumnSort } from '../models/table-col-sort';

export const LIST_DEBIT_COLUMNS: TableColumnSort[] = [
  { field: 'partCode', label: 'Part Code', isSortable: true },
  { field: 'partName', label: 'Part Name', isSortable: true },
  { field: 'partDescription', label: 'Part Description', isSortable: true },
  { field: 'cedexCode', label: 'Cedex Code', isSortable: true },
  { field: 'openingQty', label: 'Opening Quantity', isSortable: true },
  { field: 'stockInQty', label: 'Stock in Quantity', isSortable: true },
  { field: 'reservedQty', label: 'Reserved Quantity', isSortable: true },
  { field: 'issuanceQty', label: 'Issuance Quantity', isSortable: true },
  { field: 'consumedQty', label: 'Consumed Quantity', isSortable: true },
  { field: 'availableQty', label: 'Available Quantity', isSortable: true },
  { field: 'closingQty', label: 'Closing Quantity', isSortable: true },
  { field: 'totalDebitQty', label: 'Total Debit Quantity', isSortable: true },
  { field: 'enterDebitQty', label: 'Enter Debit Quantity', isSortable: true },
  { field: 'remark', label: 'Remark', isSortable: true },
];
