import { TableColumnSort } from "../../masters/models/table-col-sort";

export const USER_NAVIGATION_LOG_COLUMNS: TableColumnSort[] = [
  { field: "UserID", label: "User" },
  { field: "PageUrl", label: "Page URL" },
  { field: "Timestamp", label: "Time Stamp" },
  { field: "IpAddress", label: "IP Address" },
];
