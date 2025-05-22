import { TableColumnSort } from "../models/table-col-sort";

export const LIST_INVENTORY_COLUMNS: TableColumnSort[] = [
  { field: "PartNo", label: "Part Code", isSortable: true, isLink: true },
  { field: "PartDescription", label: "Part Description", isSortable: true },
  { field: "CedexCode", label: "Cedex Code", isSortable: true },
  { field: "IsRefrigerant", label: "Refrigerant", isSortable: true },
  { field: "OpeningQuantity", label: "Opening Quantity", isSortable: true },
  { field: "StockInQuantity", label: "Stock in Quantity", isSortable: true },
  { field: "ReservedQuantity", label: "Reserved Quantity", isSortable: true },
  { field: "IssuanceQuantity", label: "Issuance Quantity", isSortable: true },
  { field: "ConsumedQuantity", label: "Consumed Quantity", isSortable: true },
  { field: "AvailableQuantity", label: "Available Quantity", isSortable: true },
  { field: "IsActive", label: "Status", isSortable: true },
];
