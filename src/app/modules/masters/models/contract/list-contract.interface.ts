export interface Contract {
  contractCode: string;
  contractName: string;
  crtByTokenID: number;
  validFrom: string;      // Consider changing to `Date` if you'll parse it
  validUntil: string;     // Same here
  operatorId: string;
  siteID: string;
}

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

export interface HourContractUpdateRequest {
  ContractCode: string;
  ContractName: string;
  OperatorId: number;
  ValidFrom: string;
  ValidUntil: string;
  ContractCodeId: number;
  SiteID: number;
  CrtByTokenID: string;
}

