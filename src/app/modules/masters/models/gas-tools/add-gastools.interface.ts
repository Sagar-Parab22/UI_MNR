export interface GasTools {
  description: string;
  nsseries: string;
  nPiece: string;
  roleModel: string;
  loud: string;
  controlDate: string;
  dateOfPurchase: string;
  isActive: boolean;
  crtByTokenID: number;
  mdByTokenID: null,
  mdDate: null
}

export interface GasToolsResponse {
  id: number;
  description: string;
  nsseries: string;
  nPiece: string;
  roleModel: string;
  loud: string;
  controlDate: string;
  dateOfPurchase: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
