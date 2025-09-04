export interface EstimateTransactionDto {
  GeoId?: number;
  EstimateId?: number;
  EstimateCategory?: string;
  OperatorId?: number;
  EstimateType?: string;
  ContainerNo?: string;
  OPSSizeType?: string;
  SzTypeId?: string;
  DamageId?: string;
  QualityId?: string;
  QualityCode?: string;
  DamageCode?: string;
  EIRNo?: string;
  PhysicalInFlw?: any;
  CSCPlateNo?: string;
  ManfMonthYr?: string;
  ContPayLoad?: number;
  ContTareWt?: number;
  ACEPNo?: string;
  EstimateStatus?: string;
  TruckNo?: string;
  DriverName?: string;
  TranspName?: string;
  DriverLSCNo?: string;
  MfgDate?: Date | string;
  MFgCode?: string;
  CrtBy?: string;
  RequestId?: number;
  DepotDamageId?: number;
  PartCode?: number;
  ErrorMsg?: string;
  MaxQty?: number;
  UOMID?: number;
  PartUOMID?: number;
  ISOSizeType?: string;
  DepotSzTy?: string;
  OperatorCodeName?: string;
  IsStandAlone?: string | boolean;
}

export interface EstimateTransactionResponse {
  Id: number;
  EstimateType: string;
  ACEPNo?: string; // Optional, if not always present
  CSCPlateNo?: string; // Optional, if not always present
  ContPayLoad: number;
  ContTareWt?: number; // Optional if sometimes empty
  ContainerNo: string;
  CrtBy: string;
  DamageId?: string; // Optional if not always present
  DriverLSCNo?: string; // Optional if sometimes missing
  DriverName: string;
  GeoId: number;
  ManfMonthYr: string;
  OPSSizeType: string;
  OperatorId: number;
  PhysicalInFlw: boolean;
  QualityId: string;
  SzTypeId: string;
  TranspName: string;
  TruckNo: string;
}
