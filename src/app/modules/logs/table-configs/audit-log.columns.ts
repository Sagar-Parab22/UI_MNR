import { TableColumnSort } from "../../masters/models/table-col-sort";

export const AUDIT_LOG_COLUMNS: TableColumnSort[] = [
  { field: "table", label: "Table" },
  { field: "operation", label: "Operation" },
  { field: "keyValue", label: "Key Value" },
  { field: "column", label: "Column" },
  { field: "newValue", label: "New Value" },
  { field: "oldValue", label: "Old Value" },
  { field: "changedAt", label: "Changed At" },
  { field: "changedBy", label: "Changed By" },
];

export const AUDIT_LOG_ROW_ACTIONS = {
  showEdit: false,
  showDelete: false,
};
