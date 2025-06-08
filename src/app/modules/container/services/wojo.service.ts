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
     ;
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
     ;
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
     ;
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

  getRepairSetItemDetails(data: any): Observable<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = data.siteID.toString();
    headersObj["EstimateId"] = data.EstimateId.toString();
    headersObj["RepairModeCode"] = data.RepairModeCode.toString();
    headersObj["MFgId"] = "0";
    headersObj["ISOSizeTypeId"] = data.ISOSizeTypeId.toString();
    headersObj["OperatorId"] = data.OperatorId.toString();
     ;

    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.REPAIR_SETITEM_DETAILS,
      headersObj
    );
  }

  getSpDetails(EstimateID: number): Observable<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["EstimateID"] = EstimateID.toString();
    headersObj["EstiamteDtlId"] = "0";

    return this.baseApiService.getWithHeaders(
      API_URLS.WORKJOBORDER.ApprovePendingEstimateWO,
      headersObj
    );
  }
 
 reAssignJobOrder(data: any): Observable<any> {
    return this.baseApiService.posts(
      API_URLS.WORKJOBORDER.REASSIGNWORKORDER,
      data
    );
  }
 
}
