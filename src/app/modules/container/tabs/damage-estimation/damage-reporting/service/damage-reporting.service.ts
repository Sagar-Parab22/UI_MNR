import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { Observable } from "rxjs";
import { API_URLS } from "../../../../../../shared/constants/constants";

@Injectable({
  providedIn: "root",
})
export class DamageReportingService {
  parts: any[];
  sparepartsFiles: any[];
  debitList: any[];
  creditList: any[];

  constructor(private baseApiService : BaseApiService) {}

  getLocationCode(SiteID: number, LocationCode: string): Observable<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["SiteID"] = SiteID.toString();
    headersObj["LocationCode"] = LocationCode;
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.LOCATION_CODE,
      headersObj
    );
  }
}
