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
      API_URLS.WORKJOBORDER.GET_STAFFDETAILS,
      {
        headers,
      }
    );
  }

  updatejoborder(joborderBody: any): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      SiteID: "4",
    });
    debugger;
    return this.baseApiService.posts(
      API_URLS.WORKJOBORDER.UPDATE_JOBORDER,
      joborderBody,
      { headers }
    );
  }

  deleteWorkOrder(EstiamteID: number, SiteID: number): Observable<any> {
    return this.baseApiService.deleteWithHeaders(
      API_URLS.WORKJOBORDER.DELETE_WORKORDER,
      { SiteID: SiteID.toString(), EstimateID: EstiamteID.toString() }
    );
  }

  deleteJobOrder(data: any): Observable<any> {
    return this.baseApiService.deleteWithBody(
      API_URLS.WORKJOBORDER.DELETE_JOBORDER,
      undefined,
      undefined,
      data
    );
  }
}
