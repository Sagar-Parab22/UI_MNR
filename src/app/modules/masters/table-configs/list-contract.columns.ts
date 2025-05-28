import { TableColumnSort } from "../models/table-col-sort";

export const LIST_CONTRACT_COLUMNS: TableColumnSort[] = [
  {
    field: "Code",
    label: "Contract Code",
    isSortable: true,
    // isLink: true,
  },
  { field: "Name", label: "Operator Name", isSortable: true },
  // { field: 'contractType', label: 'Contract Type' },
  { field: "ValidFrom", label: "Valid from", isSortable: true },
  { field: "ValidUntil", label: "Valid till", isSortable: true },
  { field: "FileName", label: "File Name", isSortable: true },
];
