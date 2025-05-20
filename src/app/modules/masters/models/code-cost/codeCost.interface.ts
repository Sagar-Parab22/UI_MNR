export interface CodeCost {
  repairMaterialCode: string;
  repairMaterialName: string;
  repairMaterialCurrency: string;
  repairMaterialCost: number;
}

export interface CodeCostResponse {
  id: number;
  code: number;
  name: string;
  currency: string;
  cost: string;
  IsActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
