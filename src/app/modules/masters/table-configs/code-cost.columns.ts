import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CODE_COST_COLUMNS: TableColumnSort[] = [
  {
    field: 'code',
    label: 'Repair Material Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'name', label: 'Repair Material Name', isSortable: true },
  { field: 'currency', label: 'Currency', isSortable: true },
  { field: 'cost', label: 'Repair Material Cost', isSortable: true },
  { field: 'status', label: 'Status', isSortable: true },
];
