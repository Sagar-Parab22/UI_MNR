import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { EstimateHeaderDto } from "../tabs/approve-estimation/models/models.interface";

@Injectable({
  providedIn: "root",
})
export class ApprovalService {
  constructor(private baseApiService: BaseApiService) {}

  // getIsoSizeType(): Observable<any[]> {
  //   const headers = new HttpHeaders({
  //     SiteID: "4",
  //   });
  //   return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_TYPE, {
  //     headers,
  //   });
  // }

  // getIsoSizeList(estimateType: string): Observable<any[]> {
  //   const headers = new HttpHeaders({
  //     SiteID: "4",
  //     OpsSzType: estimateType,
  //   });
  //   return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_LIST, {
  //     headers,
  //   });
  // }

  getApprovalData(estimateID: number, siteID: number): Observable<any> {
    debugger;
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
      EstimateID: estimateID.toString(),
    });

    return this.baseApiService.getHeaders(
      API_URLS.ESTIMATION_APPROVAL.GET_ESTIMATE_BY_ID,
      {
        headers,
      }
    );
  }

  updateStatus(estimateDto: EstimateHeaderDto): Observable<any> {
    return this.baseApiService.post(
      API_URLS.ESTIMATION_APPROVAL.UPDATE_ESTIMATE,
      estimateDto
    );
  }

  deleteEstimate(estimateDto: EstimateHeaderDto): Observable<any> {
    return this.baseApiService.deleteWithBody(
      API_URLS.ESTIMATION_APPROVAL.DELETE_ESTIMATE,
      undefined,
      undefined,
      estimateDto
    );
  }
}
