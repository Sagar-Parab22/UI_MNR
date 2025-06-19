import { TableColumnSort } from "../../masters/models/table-col-sort";

export const USER_NAVIGATION_LOG_COLUMNS: TableColumnSort[] = [
  { field: "user", label: "User" },
  { field: "pageUrl", label: "Page URL" },
  { field: "timeStamp", label: "Time Stamp" },
  { field: "ip", label: "IP Address" },
];
