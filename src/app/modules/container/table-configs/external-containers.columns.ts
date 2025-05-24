import { TableColumnSort } from "../../masters/models/table-col-sort";

export const LIST_EXTERNAL_CONTAINERS_COLUMNS: TableColumnSort[] = [
  {
    field: "ContainerNo",
    label: "Container No.",
    isSortable: true,
    isLink: true,
  },
  { field: "OperatorCodeName", label: "Operator", isSortable: true },
  { field: "ISOSzType", label: "Container ISO Size/Type", isSortable: true },
  { field: "EstimateNo", label: "Estimation ID", isSortable: true },
  { field: "EstimateStatus", label: "Estimation Status", isSortable: true },
  { field: "ConditionCode", label: "Condition Code", isSortable: true },
  { field: "QualityCode", label: "Quality Code", isSortable: true },
  {
    field: "PendingEstimationCompletion",
    label: "WOJO Status",
    isSortable: true,
  },
];
