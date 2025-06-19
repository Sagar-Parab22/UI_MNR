import { TableColumnSort } from "../../masters/models/table-col-sort";

export const ERROR_LOG_COLUMNS: TableColumnSort[] = [
  { field: "timestamp", label: "Timestamp" },
  { field: "message", label: "Message" },
  { field: "stackTrace", label: "Stack Trace" },
  { field: "page", label: "Page" },
];

export const ERROR_LOG_ROW_ACTIONS = {
  showEdit: false,
  showDelete: false,
};
