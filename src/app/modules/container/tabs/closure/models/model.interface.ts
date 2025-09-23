export interface EstimateDetails {
  ID: number;
  StaffId: number;
  JONumber: string;
  ACEPNo: string;
  ApprovedBy: string;
  ApprovedTime: string;
  CSCPlateNo: string;
  Code: string;
  ConsumedQuantity: number | null;
  ContMfgYear: string;
  ContPayload: number;
  ContTareWeight: number;
  ContainerNo: string;
  CrtByTokenID: number;
  DIMValue: string;
  EDILogCreatedDate: string | null;
  EIRNo: string;
  EstimateCompletedOn: string;
  EstimateCreatedDate: string;
  AssignedOn?: string;
  EstimateID: number;
  EstimateSendBy: string;
  EstimateStatus: string;
  ISOSizeTypeId: number;
  ISOSzType: string;
  InFlowDt: string;
  IssuanceQuantity: number | null;
  LineLabourCharge: number;
  LineMaterialCharge: number;
  LongName: string | null;
  ModeCodeDescription: string;
  Name: string | null;
  Number: string;
  OPR: string;
  OperatorId: number;
  OperatorSizeType: string;
  PartCode: string | null;
  PartyLabourCharge: number;
  PartyMaterialCharge: number;
  RepairStaffName: string;
  SentOn: string;
  TotalCharges: number;
  EstimateDetailID: number;
  CrtDate?: string;
}

export interface JobOrder {
  AssignedOn: string;
  AssignedTo: string;
  Code: string;
  ID: number;
  JONumber: string;
  JOStatus: string;
  LabourCharges: number;
  LabourHours: number;
  MaterialCharges: number;
  ModeCode: string;
  Qty: number;
  Responsible: string;
  StaffId: number;
  TotalCharges: number;
  JobOrder: string;
}

export interface EstimateDetailDto {
  estimateId: number;
  jobOrderNo: string;
  estimateDtlID: number;
}

export interface TimeSheetDTO {
  EstimateDtlId?: number | null;
  ArtisanStartDate?: string | null;
  ArtisanEndDate?: string | null;
  TimeSpent?: string | null;
  StaffId?: number | null;
  CrtBy?: string | null;
  GeoId?: number | null;
  Flag?: string | null;
  ErrorMessage?: string | null;
  JONo?: string | null;
}

export interface JobOrderTimeEntry {
  CrtBy: string;
  CrtDate: string;
  JobOrder: string;
  StartTime: string;
  SttafCodeName: string;
  ToTime: string;
  TotalTime: string;
}

export interface EstimateDetailDto {
  EstimateId: number;
  JobOrderNo: string;
  EstimateDtlID: number;
}

export interface JobOrderDto {
  JONo: string;
  StaffId: number;
  EstimateDtlID: number;
  EstimateId: number;
}

export interface ConsumedIssuance {
  mode: string;
  code: string;
  repairDescription: string;
  partDescription: string;
  partCode: string;
  currency: string;
  mfgCode: string;
  maxQty: number;
  id: number;
  issuanceQuantity: number;
  consumedQuantity: number;
  unblockQuantity: number;
  isRefrigerant: boolean;
  issuanceRemark: string;
  consumedRemark: string;
  estimateId: number;
}
