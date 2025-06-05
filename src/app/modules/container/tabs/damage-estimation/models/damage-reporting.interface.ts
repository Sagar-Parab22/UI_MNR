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
  
  export interface PendingEstimation {
    EstimateId: number;
    EstimateDtlID: number;
    RepairSetItemId: number;
    RepairModeCode: string;
    RepairModeCodedesc: string;
    LocationCode: string;
    CompCode: string;
    RP1: string;
    RP2: string;
    Qty: number;
    Max: string;
    Responsible: string;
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
    partDtlNo:any;
  }