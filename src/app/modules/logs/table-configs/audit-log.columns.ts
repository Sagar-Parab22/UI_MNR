import { TableColumnSort } from "../../masters/models/table-col-sort";

export const AUDIT_LOG_COLUMNS: TableColumnSort[] = [
  { field: "TableName", label: "Table" },
  { field: "Operation", label: "Operation" },
  { field: "KeyValue", label: "Key Value" },
  { field: "ColumnName", label: "Column" },
  { field: "NewValue", label: "New Value" },
  { field: "OldValue", label: "Old Value" },
  { field: "ChangedAt", label: "Changed At" },
  { field: "ChangedBy", label: "Changed By" },
];

export const AUDIT_LOG_ROW_ACTIONS = {
  showEdit: false,
  showDelete: false,
};
