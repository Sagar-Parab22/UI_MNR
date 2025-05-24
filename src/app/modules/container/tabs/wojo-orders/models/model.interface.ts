export interface EstimateDetailDTO {
  ACEPNo: string; // e.g., "adsd"
  ApprovedBy: string; // e.g., "4"
  ApprovedTime: string; // e.g., "01 Jan 1900 00:00"
  CSCPlateNo: string; // e.g., "asdad"
  Code: string; // e.g., "EUR"
  ContMfgYear: string; // e.g., "2025"
  ContPayload: number; // e.g., 12
  ContTareWeight: number; // e.g., 2
  ContainerNo: string; // e.g., "HARU1369257"
  CrtByTokenID: number | null; // e.g., 4
  DIMValue: string; // e.g., "Damage"
  EDILogCreatedDate: string | null; // e.g., null
  EIRNo: string; // e.g., ""
  EstimateCompletedOn: string; // e.g., "01 Jan 1900 00:00"
  EstimateCreatedDate: string; // e.g., "May 19 2025  8:21"
  EstimateID: number; // e.g., 59
  EstimateSendBy: string; // e.g., ""
  EstimateStatus: string; // e.g., "Approved"
  ISOSzType: string; // e.g., "22G0"
  InFlowDt: string; // e.g., "19 May 2025 00:00"
  LineLabourCharge: number; // e.g., 0
  LineMaterialCharge: number; // e.g., 0
  LongName: string | null; // e.g., null
  Number: string; // e.g., "ESXXROM250512361X.01"
  OPR: string; // e.g., "MSK/MAERSKLINE"
  OperatorSizeType: string; // e.g., "40OPEN"
  PartyLabourCharge: number; // e.g., 45
  PartyMaterialCharge: number; // e.g., 51
  RepairStaffName: string; // e.g., ""
  SentOn: string; // e.g., ""
  TotalCharges: number; // e.g., 96
}

export interface EstimateJob {
  AssignedTo: string | null; // e.g., null
  CurrencyName: string; // e.g., "EURO"
  Description: string; // e.g., "Periodic Preventative Maintenance Service"
  EstimateDetailId: number; // e.g., 16
  JobOrder: string; // e.g., "ESXXROM250512361X.01-JO001"
  LabourHours: number; // e.g., 1.5
  LabourValue: number; // e.g., 45
  MaterialValue: number; // e.g., 51
  ModeCode: string; // e.g., "31/0952"
  Qty: number; // e.g., 2
  TotalValue: number; // e.g., 96
}

export interface JobAssignment {
  GeoId: number;
  EstimateID: number;
  StaffId: number;
  Json_Values: JobDetail[];
  CrtBy: string;
}

export interface JobDetail {
  EstimateDtlID: number;
  JobNo: string;
  AssignedTo: string;
  Remark: string;
}

export interface ForemanData {
  Id: number;
  FullName: string;
}
