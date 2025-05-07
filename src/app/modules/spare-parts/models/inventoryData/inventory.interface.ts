export interface InventoryData {

    PartNo: any;
    PartDescription: string;
    CedexCode: string;
    isRefrigerant: boolean;
    GasType: number;
    MaxQuantity: number;
    isConsumable: boolean;
}

export  interface VendorData {
    vendor: string;
    manufacturerName: string;
    manufacturerPartNo: string;
    openingQuantity: number;
    stockInQuantity: number;
    buyingPrice: number;
    currency: string;
    active: boolean;
  }

  export interface CombinedData {
    inventory: InventoryData;
    vendors: VendorData[];
  }
