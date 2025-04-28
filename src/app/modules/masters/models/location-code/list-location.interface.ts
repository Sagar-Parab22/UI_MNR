export interface Location {
  code: string;
  name: string;
  longName: string;
  frName: string;
  active: string;
  mapComponentCode: string;
  repairItemMapping: string;
}

export interface LocationResponse {
  code: string;
  name: string;
  longName: string;
  frName: string;
  isActive: boolean;
  mapComponentCode: string;
  repairItemMapping: string;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
