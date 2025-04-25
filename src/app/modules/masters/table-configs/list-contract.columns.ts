import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CONTRACT_COLUMNS: TableColumnSort[] = [
  {
    field: 'contractCode',
    label: 'Contract Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'operatorName', label: 'Operator Name', isSortable: true },
  { field: 'contractType', label: 'Contract Type', isSortable: true },
  { field: 'validFrom', label: 'Valid from', isSortable: true },
  { field: 'validTill', label: 'Valid till', isSortable: true },
];
