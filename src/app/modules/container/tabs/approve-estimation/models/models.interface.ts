export interface Estimate {
  EstimateID: string;
  OperatorName: string;
  EstimateType: string;
  Number: string;
  ContainerNo: string;
  ISOSzType: string;
  OPSSzType: string;
  DamageCode: string;
  DIMValue: string;
  EIRNo: string;
  InPhysicalTime: string;
  CSCPlateNo: string;
  ContMfgYear: string;
  ContPayload: number;
  ContTareWeight: number;
  ACEPNo: string;
  CurrencyCode: string;
  LineLabourCharge: number;
  LineMaterialCharge: number;
  PartyLabourCharge: number;
  PartyMaterialCharge: number;
  TotalCharges: number;
  EstimateStatus: string;
  CrtByTokenID: number;
  CrtDate: string;
  ToAddress: string;
}

export interface EstimateHeaderDto {
  estimateId: number;
  containerNo: string;
  estimateStatus: string;
  flag: string;
  siteID: number;
  isActive: boolean;
  approvedBy: number;
  CrtBy: number;
}
