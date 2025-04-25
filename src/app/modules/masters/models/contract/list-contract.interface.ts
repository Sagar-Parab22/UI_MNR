export interface Contract {}

export interface ContractResponse {
  id: number;
  code: string;
  name: string;
  type: string;
  controlDate: string;
  validFrom: string;
  validTill: string;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
