export interface Exchange {}

export interface ExchangeResponse {
  id: number;
  siteID: number;
  code: string;
  name: string;
  longName: string;
  isInvoice: boolean;
  isTariff: boolean;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
