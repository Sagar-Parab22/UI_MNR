export interface ModeCodeSet {
  code: string;
  name: string;
  isActive: boolean;
  isMode: boolean;
  isBoxUnitReq: boolean;
  isPartReq: boolean;
}

export interface ModeCodeSetResponse {
  id: number;
  code: number;
  name: string;
  IsActive: boolean;
  isMode: boolean;
  isBoxUnitReq: boolean;
  isPartReq: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}

export interface RepairSet {
  ID?: number;
  Code?: string;
  Name?: string;
  IsActive?: boolean;
  IsMode?: boolean;
  IsBoxUnitReq?: boolean;
  IspartReq?: boolean;
  MMRepairMaterialId?: number;
  MMRepairCode?: string;
  MMRepairName?: string;
  MMRepairAmount?: number;
  RepairSetItemId?: number;
  RepairMaterialId?: number;
  Amount?: string;
  RepairSetMode?: string;
  RepairSetCode?: string;
  RepairDescrption?: string;
  XMl_Values?: any; // Consider using a more specific type if known (e.g., array or object)
  SiteId?: number;
  CrtByTokenID?: any;
  CrtBy?: any;
  CrtDate?: string;
  mdByTokenID: any;
}
