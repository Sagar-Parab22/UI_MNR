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

  export interface ReportQueueItem {
    ID: number;
    CrtDate: string;
    IsActive: boolean;
    IsComplete: number;
    NoOfDownload: number;
    ReportCompleteDate: string | null;
    ReportFiletype: string;
    ReportName: string;
    ReportQueueName: string;
    ReportType: string;
    RptFileName: string;
    Status: string;
    Type: string;
  }

  export interface ReportParameter {
    ID: number;
    Label: string;
    Type: string;
    ParameterFieldName: string;
    SourceQuery?: string;
    IsMandatory: boolean;
    [key: string]: any; // For additional fields
  }

  export interface ReportQueueParameter {
    ID: number;
    CrtDate: string;
    IsActive: boolean;
    QueueID: number;
    ParameterID: number;
    Type: string;         // Consider using a union type like 'DropDown' | 'DateTime' if known
    Value: string;        // ISO string for date or other string values
  }