export interface Debit {}

export interface DebitResponse {
  partCode: number;
  partName: string;
  partDescription: string;
  cedexCode: string;
  openingQty: string;
  stockInQty: string;
  reservedQty: string;
  issuanceQty: string;
  consumedQty: string;
  availableQty: string;
  closingQty: string;
  totalDebitQty: string;
  enterDebitQty: string;
  remark: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
