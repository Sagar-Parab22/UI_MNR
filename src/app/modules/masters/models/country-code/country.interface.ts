export interface Country {
  countryCode: string;
  countryName: string;
}

export interface CountryResponse {
  id: number;
  code: string;
  name: string;
  longName: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
