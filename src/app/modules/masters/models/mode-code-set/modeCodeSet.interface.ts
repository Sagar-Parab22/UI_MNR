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
