import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";

@Injectable({
  providedIn: "root",
})
export class WorkJobOrderService {
  constructor(private baseApiService: BaseApiService) {}

  getPendingWorkOrderDetails(
    estimateID: number,
    siteID: number
  ): Observable<any> {
    debugger;
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
      EstimateID: estimateID.toString(),
    });

    return this.baseApiService.getHeaders(
      API_URLS.WORKJOBORDER.GET_WORKORDERDATA,
      {
        headers,
      }
    );
  }

  getJobOrder(estimateID: number, siteID: number): Observable<any> {
    debugger;
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
      EstimateID: estimateID.toString(),
    });

    return this.baseApiService.getHeaders(
      API_URLS.WORKJOBORDER.GET_JOBORDERDATA,
      {
        headers,
      }
    );
  }

  getStaffDetails(siteID: number): Observable<any> {
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
    });

    return this.baseApiService.getHeaders(
      API_URLS.WORKJOBORDER.GET_WORKORDERDATA,
      {
        headers,
      }
    );
  }
}
