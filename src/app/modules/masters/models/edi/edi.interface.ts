export interface Edi {}

export interface EdiResponse {
  id: number;
  ediType: string;
  frequency: string;
  toAddress: string;
  operatorGeoCode: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
  operatorType: string;
  emptyPool: string;
  operatorName: string;
  emptyType: string;
  geoCode: string;
  communicationType: string;
  operatorId: number;
  ediTypeId: number;
  siteId: number;
  status: string;
}
