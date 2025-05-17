export interface IsoSizeType {
    Id: number;
    ISOSzType: string;
    OperatorSizeType: string;
    IsRefCargo: string;
  }
  
 export interface EstimateType {
    Id: number;
    Desc: string;
    Code : string;
  }
  
  export interface IsoSizeTypeList {
    Id: number;
    ISOSzType: string;
    OperatorSizeType: string;
    IsRefCargo: string;
  }
  
  export interface QualityCode {
    ID: number;
    Name: string;
    Code: string;
  }
  
  export interface ConditionCode {
    DMDamageId: number;
    DMGCode: string;
    DamageCode: string;
  }
  
  export interface operatorCode {
    Id: number;
    OperatorCode: string;
    OperatorCodeName: string;
  }