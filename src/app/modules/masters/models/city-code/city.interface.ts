export interface City {
  countryCodeCity: string;
  cityCode: string;
  cityName: string;
}

export interface CityResponse {
  id: number;
  countryID: number;
  code: string;
  name: string;
  longName: string;
  IsActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
