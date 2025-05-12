export interface SparePartInventory {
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
  
  export interface SparePartInventoryResponse {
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
  