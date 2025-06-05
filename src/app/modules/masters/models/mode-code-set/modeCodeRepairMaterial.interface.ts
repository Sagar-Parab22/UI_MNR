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
  IsActive: string;
  GeoId: number;
  RepairMaterials: RepairMaterialDto[];
}
