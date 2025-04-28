export interface Credit {}

export interface CreditResponse {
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
  totalCreditQty: string;
  enterCreditQty: string;
  remark: string;
  isActive: boolean;
  crtByTokenID: number;
  crtDate: string;
  mdByTokenID: number;
  mdDate: string;
}
