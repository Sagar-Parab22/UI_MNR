import { TableColumnSort } from '../models/table-col-sort';

export const LIST_CODE_COST_COLUMNS: TableColumnSort[] = [
  {
    field: 'Code',
    label: 'Repair Material Code',
    isSortable: true,
    isLink: true,
  },
  { field: 'Name', label: 'Repair Material Name', isSortable: true },
  { field: 'Currency', label: 'Currency', isSortable: true },
  { field: 'Costs', label: 'Repair Material Cost', isSortable: true },
  { field: 'IsActive', label: 'Status', isSortable: true },
];
