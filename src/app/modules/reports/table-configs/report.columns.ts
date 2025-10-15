import { TableColumnSort } from "../../../shared/components/sortable-table/sortable-table.component";

export const LIST_REPORT_COLUMNS: TableColumnSort[] = [
  { field: "ID", label: "Report ID", isSortable: true },
  { field: "ReportName", label: "Report Name", isSortable: true },
  { field: "ReportType", label: "Report Type", isSortable: true },
  { field: "ReportFiletype", label: "Report File Type", isSortable: true },
  { field: "NoOfDownload", label: "No. of Downloads", isSortable: true },
  { field: "createdBy", label: "Created By", isSortable: true },
  { field: "CrtDate", label: "Created On", isSortable: true },
];

export const LIST_REPORT_CONFIGURATION_COLUMNS: TableColumnSort[] = [
  { field: "Name", label: "Report Name", isSortable: true },
  { field: "ReportType", label: "Report Type", isSortable: true },
  { field: "CrtByTokenID", label: "Created By", isSortable: true },
  { field: "CrtDate", label: "Created On", isSortable: true },
  { field: "RdlFilePath", label: "	RDL File Path", isSortable: true },
];

export const LIST_REPORT_CONFIGURATION_PARAMETERS_COLUMNS: TableColumnSort[] = [
  { field: "Label", label: "Label Name", isSortable: true },
  {
    field: "ParameterFieldName",
    label: "Parameter Field Name",
    isSortable: true,
  },
  { field: "Type", label: "Field Type", isSortable: true },
  { field: "IsMandatory", label: "Is Mandatory?", isSortable: true },
];
