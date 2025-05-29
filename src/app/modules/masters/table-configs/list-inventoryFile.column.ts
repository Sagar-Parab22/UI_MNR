import { TableColumnSort } from "../models/table-col-sort";

export const LIST_INVENTORY_LISTS_COLUMNS: TableColumnSort[] = [
  { field: "poNumber", label: "PO Number", isSortable: true },
  { field: "grNumber", label: "GR Number", isSortable: true },
  { field: "fileName", label: "Cedex Code", isSortable: true, isLink: true },
  { field: "remark", label: "Remark", isSortable: true },
  { field: "status", label: "Status", isSortable: true },
];
