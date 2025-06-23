import { TableColumnSort } from "../../masters/models/table-col-sort";

export const ERROR_LOG_COLUMNS: TableColumnSort[] = [
  { field: "Timestamp", label: "Timestamp" },
  { field: "Message", label: "Message" },
  { field: "StackTrace", label: "Stack Trace" },
  { field: "Controller", label: "Page" },
];

export const ERROR_LOG_ROW_ACTIONS = {
  showEdit: false,
  showDelete: false,
};
