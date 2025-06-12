export interface VendorStockData {
  CurrencyName: string;
  CurrencyID: number;
  ID: number;
  ManufacturerName: string;
  ManufacturerPartNo: string;
  OpeningQuantity: number;
  Price: number;
  StockInQuantity: number;
  StockInventoryID: number;
  Vendor: string;
}


export interface VendorFormItem {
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
  SingleDeleteID?: number;

}

export interface SparePartPayload {
  ID: number;
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  GasType?: string;
  IsConsumable: boolean;
  IsRefrigerant: boolean;
  SiteID: number;
  OpeningQuantity: number;
  MaxQuantity: number;
  Currency: number;
  BuyingPrice: number;
  mnrtSparePartStockInventories: VendorFormItem[];
  DeleteID: number[];
}