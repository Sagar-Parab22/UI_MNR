
export interface NewInventoryData  {
    Site: number;
    Operator: number;
    Code: number | string;
    Description: string;
    Price: string;
    Currency: number;
    inventaire: string;
  }
  
  
  
  export interface NewInventoryDataResponse  {
    Operator: string;
    Code: string;
    Description: string;
    Price: string;
    Currency: number;
    inventaire: string;
    isActive: boolean;
    crtByTokenID: number;
    crtDate: string;
    mdByTokenID: number;
    mdDate: string;
  }
  