export interface Staff {
  repairMaterialCode: string;
  repairMaterialName: string;
  repairMaterialCurrency: string;
  repairMaterialCost: number;
}

export interface StaffResponse {
  id: number;
  code: number;
  name: string;
  category: string;
  level: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
