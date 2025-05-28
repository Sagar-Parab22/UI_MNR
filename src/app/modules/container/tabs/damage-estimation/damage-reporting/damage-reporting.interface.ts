export interface LocationCode {
  ID: number;
  Code: string;
  Name: string;
}

export interface RepairModeCode {
  ID: number;
  Name: string;
  Code: string;
  LocationCode: string;
}

export interface DamageType {
  ID: number;
  LongName: string;
  Code: string;
}

export interface RepairType {
  ID: number;
  LongName: string;
  Code: string;
}

export interface ResponsibleType {
  Id: number;
  Type: string;
  Code: string;
  Desc: string;
}

export interface UOMType {
  ID: number;
  Code: string;
}

export interface ComponentCodeType {
  ID: number;
  Name: string;
  Code: string;
  LocationCode: string;
}

export interface SharedDataType {
  OperatorID: number;
  EstimationID: number;
  EstimateNo: string;
  EstimateDoneBy: string;
  CSCPlateNo: string;
  ManfMonthYr: string;
  ContPayLoad: number;
  ContTareWt: number;
  ACEPNo: string;
  MfgId: string;
  MFgName: string;
  ISOSzType?: string;
}

export interface RepairItem {
  Id: number;
  RepairSetId: number;
  ModeCode: string;
  Description: string;
  ModeCodeDescription: string;
}

export interface PartCodeSharedType {
  RepairModeCode: string;
  OperatorId: number | undefined;
}

export interface PartTypeData {
  partNo: string;
  partId: number;
}

export interface PartNumberUOMData {
  Id: number;
  Code: string;
  IsRefrigerant: number;
}

export interface MaxQtyData {
  MaxQty: number;
  LOVId: number;
}

export interface ContainerTypeData {
  GeoId?: number;
  EstimateId?: number;
  EstimateNo?: string;
  EstimateDoneBy?: string;
  CSCPlateNo?: string;
  ContMfgYr?: string;
  ContPayload?: number;
  ContTareWeight?: number;
  ACEPNo?: string;
  MfgId?: string;
  MfgName?: string;
  ISOSzType?: string;
  Comments?: string;
  LabourRate?: number;
  LabourCharges?: number;
  ID?: number;
  SizeTypeID?: string;
  [key: string]: any;
}
