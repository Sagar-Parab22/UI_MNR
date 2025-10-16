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
  EstimateDetailId: number;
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

export interface Estimate {
  EstimateID: number;
  ContainerNo: string;
  OPR: string;
  ISOSzType: string;
  Number: string;
  LongName: string | null;
  EstimateStatus: string;
  Code: string;
  DIMValue: string;
  OperatorSizeType: string;
  EIRNo: string;
  InFlowDt: string;
  CSCPlateNo: string;
  ContMfgYear: string;
  ContPayload: number;
  ContTareWeight: number;
  ACEPNo: string;
  RepairStaffName: string;
  EstimateCompletedOn: string;
  EstimateSendBy: string;
  SentOn: string;
  LineLabourCharge: number;
  LineMaterialCharge: number;
  PartyLabourCharge: number;
  PartyMaterialCharge: number;
  TotalCharges: number;
  ApprovedBy: string;
  ApprovedTime: string;
  CrtByTokenID: number;
  EstimateCreatedDate: string;
  EDILogCreatedDate: string | null;
  Name: string | null;
  OperatorId: number;
  ISOSizeTypeId: number;
  ModeCodeDescription: string;
  ApprovedByName: string | null;
  EstimationSentByName: string | null;
}

export interface RepairItem {
  ModeCode: string;
  RepairSetItem: string;
  PartCode: string;
  Description: string;
  IsRefrigerant: boolean;
  ReservedQty: number;
  IssuanceQty: number;
  ConsumedQty: number;
  Remark: string;
  IsEditable: boolean;
}

export interface JobOrderDetail {
  JobOrderStatus?: string;
  ADRIRIDName: string;
  AssignedTo: number | null;
  AsteCase: string;
  CEFRANo: string;
  CERFAGenDate: string;
  CarrierWaste: string;
  CefraConsumedQuantity: number;
  CefraID: number;
  CertificateCapacityNo: string;
  RepairSetItem: string;
  Code: string;
  ConsumedQuantity: number;
  ContainerInfo: string;
  Currency: string;
  Description: string;
  EquipHCFCHFCWithoutLeakDetection: string;
  EquipHFCWithLeakDetection: string;
  EstimateDetailID: number;
  EstimateDtlSPTotal: number;
  FluidIntendedForTreatment: number;
  FluidRetainsForReuse: number;
  GASDate: string;
  GASMonth: string;
  GASYear: string;
  GasDetail: string;
  GasType: string;
  GasTypeValue: number;
  HCFCEquipmentRefrigerantQuantity: string;
  HFCPFCEquipmentRefrigerantQuantity: string;
  ID: number;
  IsLastJO: boolean;
  IsRecycle: string;
  IsRefrigerant: boolean;
  IssuanceQuantity: number;
  IssuanceRemark: string;
  JONumber: string | null;
  LastJOCDate: string;
  LeakDetectionSystem: string;
  LeaksObserved: string;
  LocationOfLeak: string;
  MaxQty: number;
  MfgCode: string;
  Mode: string;
  Name: string;
  NatureIntervention: string;
  NatureInterventionOther: string;
  Number: string;
  Observation1: string;
  Observation2: string;
  PartCode: string;
  PartDescription: string;
  ProcessingSlipNumber: string;
  Qty: number;
  QuantityReceived: string;
  RIDCode: string;
  RecycledFluid: number;
  RegeneratedFluid: number;
  Remark: any;
  RepairOfLeak: string;
  SMQuantitySlipNo: string;
  SellingPrice: number;
  SiteAdd: string;
  StockID: number;
  TreatmentFacility: string;
  TreatmentFacilityNameAddress: string;
  TreatmentTranSlipNo: string;
  UnblockQuantity: number;
  Wastedestinationfacility: string;
  IsEditable: boolean;
  ApprovedByName: string;
  EstimationSentByName: string;
}

export interface JobRepairItem {
  ID?: number | null;
  Mode: string;
  Code: string;
  Description: string;
  PartCode: string;
  PartDescription: string;
  IsRefrigerant: boolean | string;
  MaxQty: number;
  IssuanceQuantity: number;
  ConsumedQuantity: number;
  IssuanceRemark: string;
  IsEditable: boolean;
}
