export interface RepairMaterialDto {
  RepairMaterialId: number;
  Amount: number;
  GeoId: number;
}

export interface RepairSetDto {
  RepairSetID: string;
  RepairSetItemID: number;
  RepairCode: string;
  RepairName: string;
  RepairSetMode: string;
  RepairSetCode: string;
  RepairDescrption: string;
  IsActive: boolean;
  GeoId: number;
  RepairMaterials: RepairMaterialDto[];
}

export interface ModeCodeDto {
  ID?: number;
  Code?: string;
  Mode?: string;
  Description?: string;
  Name?: string;
  IsMode?: boolean;
  IsActive?: boolean;
  CrtDate?: string;
  CrtByTokenID?: number;
}
