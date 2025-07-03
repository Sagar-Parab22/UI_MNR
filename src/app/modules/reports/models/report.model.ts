export interface Auditable {
    CrtByTokenID?: number;
    CrtDate?: string;
    MdByTokenID?: number;
    MdDate?: string;
  }

export interface MnrmReport extends Auditable {
    ID: number;
    SiteID: number;
    Name: string;
    TypeID: number;
    RdlFilePath: string;
    IsActive: boolean;
    // CrtByTokenID: number;
    // CrtDate: string;
    // MdByTokenID: number;
    // MdDate: string;
    mnrmReportParameters: MnrmReportParameter[];
    mnrmReportQueries: MnrmReportQuery[];
  }

  export interface MnrmReportParameter extends Auditable {
    ID: number;
    ReportID: number;
    Label: string;
    Type: string;
    MaxFieldLength?: number;
    ParameterFieldName: string;
    SourceQuery?: string;
    IsMandatory: boolean;
    IsActive: boolean;
    // CrtByTokenID: number;
    // CrtDate: string;
    // MdByTokenID: number;
    // MdDate: string;
    
  }

  export interface MnrmReportQuery extends Auditable {
    ID: number;
    ReportID: number;
    Name: string;
    IsActive: boolean;
    // CrtByTokenID?: number;
    // CrtDate?: string;
    // MdByTokenID?: number;
    // MdDate?: string;
  }

  export interface ReportConfigMetadata {
    ID: number;
    Name: string;
    RdlFilePath: string;
    ReportType: string;
    ReportTypeCode: string;
    SiteID: number;
    TypeID: number;
    CrtByTokenID: string;
    CrtDate: string;
  }

  export interface ReportQueryName {
    ID: number;
    query: string;
  }