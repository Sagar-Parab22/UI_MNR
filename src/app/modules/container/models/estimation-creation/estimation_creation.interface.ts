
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
    EIRNo?: string;
    PhysicalInFlw?: boolean;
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
  }
  
  