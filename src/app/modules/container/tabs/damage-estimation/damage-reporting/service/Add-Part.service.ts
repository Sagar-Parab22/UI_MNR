import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { Observable } from "rxjs";
import { API_URLS } from "../../../../../../shared/constants/constants";

@Injectable({
  providedIn: "root",
})
export class AddPartService {
  baseApiService = inject(BaseApiService);
  constructor() {}

  async getPartCode(
    SiteID: number,
    OperatorId: number,
    MFgId: string ,
    RepairModeCode: string
  ): Promise<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["RepairModeCode"] = RepairModeCode;
    headersObj["OperatorId"] = OperatorId.toString();
    headersObj["MFgId"] = MFgId;
    headersObj["SiteID"] = SiteID.toString();
    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.LOCATION_CODE,
      headersObj
    );
  }
}
