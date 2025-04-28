export interface ModeCodeSet {
  code: string;
  name: string;
  status: string;
}

export interface ModeCodeSetResponse {
  id: number;
  code: number;
  name: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
