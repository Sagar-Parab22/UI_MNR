import { Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { API_URLS } from "../../../../../../shared/constants/constants";

@Injectable({
  providedIn: "root",
})
export class DamageReportingService {
  constructor(private baseApiService: BaseApiService) {}

  async getLocationCode(SiteID: number, LocationCode: string): Promise<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["SiteID"] = SiteID.toString();
    headersObj["LocationCode"] = LocationCode;
    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.LOCATION_CODE,
      headersObj
    );
  }

  async GetComponentCode(
    SiteID: number,
    LocationCode: string,
    ComponentCode: string
  ): Promise<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["SiteID"] = SiteID.toString();
    headersObj["LocationCode"] = LocationCode;
    headersObj["ComponentCode"] = ComponentCode;

    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.COMPONENT_CODE,
      headersObj
    );
  }

  async getDamageType(DamageType: string): Promise<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["DamageType"] = DamageType;
    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.DAMAGE_TYPE,
      headersObj
    );
  }

  async getRepairType(RepairTypeItem: string): Promise<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["RepairTypeItem"] = RepairTypeItem;
    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.REPAIR_TYPE,
      headersObj
    );
  }

  async GetResponsible(Responsible: string): Promise<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["LovType"] = Responsible;
    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.RESPONSIBLE_TYPE,
      headersObj
    );
  }

  async GetUOM(): Promise<any> {
    return await this.baseApiService.getAsync(API_URLS.ESTIMATION_CREATION.UOM);
  }

  async GetRepairModeCode(
    OperatorID: number,
    Text: string,
    IsLiveReefer: string,
    EstimateId: number,
    LocationCode: string,
    SiteID: number
  ): Promise<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["OperatorId"] = OperatorID.toString();
    headersObj["Text"] = Text;
    headersObj["IsLiveReefer"] = IsLiveReefer;
    headersObj["EstimateId"] = EstimateId.toString();
    headersObj["LocationCode"] = LocationCode;
    headersObj["SiteID"] = SiteID.toString();

    return await this.baseApiService.getWithHeadersAsync(
      API_URLS.ESTIMATION_CREATION.REPAIRMODE_CODE,
      headersObj
    );
  }
}
