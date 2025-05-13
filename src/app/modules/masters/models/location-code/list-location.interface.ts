export interface Location {
  Code: string;
  Name: string;
  LongName: string;
  frName: string;
  IsActive: string;
  mapComponentCode: string;
  repairItemMapping: string;
}

export interface LocationResponse {
  Code: string;
  Name: string;
  LongName: string;
  IsActive: boolean;
  mapComponentCode: string;
  repairItemMapping: string;
  CrtByTokenID: number;
  CrtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
