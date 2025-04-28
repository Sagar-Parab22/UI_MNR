export interface Edi {}

export interface EdiResponse {
  id: number;
  ediType: string;
  frequency: string;
  address: string;
  operatorGeoCode: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
