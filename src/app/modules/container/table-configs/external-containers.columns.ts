import { TableColumnSort } from "../../masters/models/table-col-sort";

export const LIST_EXTERNAL_CONTAINERS_COLUMNS: TableColumnSort[] = [
  {
    field: "ContainerNo",
    label: "Container No.",
    isSortable: true,
    isLink: true,
  },
  { field: "OperatorCodeName", label: "Operator", isSortable: true },
  { field: "ISOSzType", label: "ISO Size/Type", isSortable: true },
  { field: "EstimateNo", label: "Estimation No", isSortable: true },
  { field: "EstimateStatus", label: "Estimation Status", isSortable: true },
  { field: "ConditionCode", label: "Condition", isSortable: true },
  { field: "QualityCode", label: "Quality", isSortable: true },
  { field: "wojoStatus", label: "WO/JO Status", isSortable: true },
];
