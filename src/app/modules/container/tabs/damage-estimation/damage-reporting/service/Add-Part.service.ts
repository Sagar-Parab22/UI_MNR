import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { API_URLS } from "../../../../../../shared/constants/constants";

@Injectable({
  providedIn: "root",
})
export class AddPartService {
  baseApiService = inject(BaseApiService);
  constructor() {}

   getPartCode(
    SiteID: number,
    OperatorId: number,
    MFgId: string ,
    RepairModeCode: string,
    
  ) {
    const headersObj: { [key: string]: string } = {};

    headersObj["RepairModeCode"] = RepairModeCode;
    headersObj["OperatorId"] = OperatorId.toString();
    headersObj["MFgId"] = MFgId;
    headersObj["SiteID"] = SiteID.toString();
    return  this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.PARTCODE,
      headersObj
    );
  }

  getPartNumberUOM(){
    return this.baseApiService.get(API_URLS.ESTIMATION_CREATION.PARTNUMBERUOM);
  }

  getMaxQty(PartDetailId : number){
    const headersObj: { [key: string]: string } = {};

    headersObj["PartDtlId"] = PartDetailId.toString();
    return  this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.MAX_QTY,
      headersObj
    );
  }

  getMappedStockPart(itemBody: any){
    return this.baseApiService.post(API_URLS.ESTIMATION_CREATION.STOCKPART_MAPPING,itemBody);
  }

}
