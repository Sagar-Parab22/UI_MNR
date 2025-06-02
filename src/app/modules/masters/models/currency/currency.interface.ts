export interface Currency {
  currencyCode: string;
  currencyName: string;
}

export interface CurrencyResponse {
  id: number;
  siteID: number;
  code: string;
  name: string;
  longName: string;
  isInvoice: boolean;
  isTariff: boolean;
  IsActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
