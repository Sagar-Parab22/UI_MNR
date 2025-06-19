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
  ContainerNo: string;
  IsStandAlone: boolean;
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
  OperatorId?: number;
  SizeTypeID?: string;
  [key: string]: any;
}

export interface PendingEstimation {
  EstimateId: number;
  EstimateDtlID: number;
  RepairSetItemId: number;
  RepairModeCode: string;
  RepairModeCodedesc: string;
  repairModeCodeName: string;
  LocationCode: string;
  CompCode: string;
  RP1: string;
  RP2: string;
  Qty: number;
  Max: string;
  Responsible: string;
  ResponsibleCode: string;
  PartNo: string;
  Comments: string;
  MaterialRate: number;
  LabourHrs: number;
  MaterialValue: number;
  LabourValue: number;
  TotalValue: number;
  LabourCharges: number;
  PartPrice: number;
  PartNo2: string;
  PartNo3: string;
  PartNo4: string;
  PartNo5: string;
  Length: number;
  Width: number;
  Height: number;
  PQt1: number;
  PQt2: number;
  PQt3: number;
  PQt4: number;
  PQt5: number;
  UOMID: number;
  Part1UOMID: number;
  Part2UOMID: number;
  Part3UOMID: number;
  Part4UOMID: number;
  Part5UOMID: number;
}

export interface FormSelectionData {
  locationCodeName: string;
  repairModeCodeName: string;
  repairModeCodes: string;
  RepairSetItemId: string;
  componentCodeName: string;
  compCode: string;
  damageTypeName: string;
  damageTypeCode: string;
  repairTypeName: string;
  repairTypeCode: string;
  uomName: string;
  responsibleName: string;
  responsibleCode: string;
  estimateDoneById: string;
  length: number;
  width: number;
  height: number;
  qty: number;
  maxQty: number;
  partNumberName1: string;
  partNumberName2: string;
  partNumberName3: string;
  partNumberName4: string;
  partNumberName5: string;
  materialRate: number;
  labourHrs: number;
  labourRate: number;
  LabourCharges: number;
  materialValue: number;
  labourValue: number;
  totalValue: number;
  RepairModeCodedesc: string;
}

export interface Part {
  PartUOMID: string;
  Qty: number;
  partNo: number;
  partNo1: number;
  partNo2: number;
  partNo3: number;
  partNo4: number;
  partNo5: number;
  MaxQty: number;
  partDtlNo: any;
}

export interface IPart {
  PartNo: string;
  Qty: number;
  PartUOMID: number;
}

export interface PendingEstimationCompletion {
  EstimateId: number;
  RepairSetItemId: number;
  RepairModeCode: string;
  RepairModeCodedesc: string;
  LocationCode: string;
  CompCode: string;
  RP1: string;
  RP2: string;
  Qty: number;
  Max: number;
  Responsible: string;
  MaterialRate: number;
  LabourHrs: number;
  MaterialValue: number;
  LabourValue: number;
  TotalValue: number;
  LabourRate: number;
  PartPrice: number;
  Length: number;
  Width: number;
  Height: number;
  UOMID: number;
  Parts: IPart[];
}

export interface DamageObject {
  estimateId: number;
  estimateDoneBy: string;
  CompleteUpdate: string;
  ESTSTATUSTYPE: string;
  dmCurrencyId: number;
  Comments: string;
  PendingEstimationCompletion: PendingEstimationCompletion[];
}

export interface EstimationPartModel {
  Comments: string;
  CompCode: string;
  EstimateDtlID: number;
  EstimateId: null | string; // Assuming it could be a string when not null
  Height: number;
  LabourCharges: null | number;
  LabourHrs: null | number;
  LabourRate: null | number;
  LabourValue: null | number;
  Length: number;
  LocationCode: string;
  MaterialRate: null | number;
  MaterialValue: null | number;
  Max: number;
  PartPrice?: null | number;
  Qty: number;
  RP1: number | string; // Could be number (1784) or string if other values exist
  RP2: number | string;
  RepairModeCode: null | string;
  RepairModeCodedesc: string;
  RepairSetItemId: null | number; // Or string depending on actual use
  Responsible: string;
  TotalValue: null | number;
  UOMID?: number;
  Width: number;
  part1: number;
  part2: number;
  part3: number;
  part4: number;
  part5: number;
  UOMID1?: number;
  UOMID2?: number;
  UOMID3?: number;
  UOMID4?: number;
  UOMID5?: number;
  Qty1?: number;
  Qty2?: number;
  Qty3?: number;
  Qty4?: number;
  Qty5?: number;
  

}
