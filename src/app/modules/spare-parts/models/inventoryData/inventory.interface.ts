export interface InventoryData {
  ID: number;
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  GasType: string;
  IsConsumable: boolean;
  IsRefrigerant: boolean;
  SiteID: number;
  MaxQuantity: number;
  DeleteID: number[];
}

export interface StockInventory {
  ID: number;
  CurrencyID: number;
  OpeningQuantity: number;
  StockInQuantity: number;
  Price: number;
  Vendor: string;
  ManufacturerName: string;
  ManufacturerPartNo: string;
  MaxQuantity: number;
  CedexCode: string;
  PartDescription: string;
  PartNo: string;
  AvailableQuantity: number;
  ClosingQuantity: number;
}

export interface VendorData extends StockInventory {}

export interface CombinedData {
  ID: number;
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  GasType: string;
  Unit: string;
  Category: string;
  SubCategory: string;
  Location: string;
  Status: string;
  IsConsumable: boolean;
  IsRefrigerant: boolean;
  SiteID: number;
  DeleteID: number[];
  mnrtSparePartStockInventories: StockInventory[];
}
