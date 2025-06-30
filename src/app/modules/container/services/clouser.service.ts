import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import {
  EstimateDetailDto,
  TimeSheetDTO,
} from "../tabs/closure/models/model.interface";

@Injectable({
  providedIn: "root",
})
export class ClouserService {
  constructor(private baseApiService: BaseApiService) {}

  getPendingWorkOrderDetails(
    estimateID: number,
    siteID: number
  ): Observable<any> {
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

  getCompleteJobOrderList(estimateID: number, siteID: number): Observable<any> {
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
      EstimateID: estimateID.toString(),
    });

    return this.baseApiService.getHeaders(
      API_URLS.CLOUSER.PENDINGJOBOREDER_LIST,
      {
        headers,
      }
    );
  }

  getReassignJobOrderList(
    StaffId: number,
    siteID: number,
    EstimateDtlID: number,
    JONo: string
  ): Observable<any> {
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
      EstimateDtlID: EstimateDtlID?.toString(),
      StaffId: StaffId.toString(),
      JONo: JONo,
    });

    return this.baseApiService.getHeaders(
      API_URLS.CLOUSER.REASSIGNJOBOREDER_LIST,
      {
        headers,
      }
    );
  }

  getTimeSheet(
    JobNumber: string,
    StaffId: number,
    EstimateDetailID: number
  ): Observable<any> {
    const headers = new HttpHeaders({
      JobNumber: JobNumber.toString(),
      StaffId: StaffId.toString(),
      EstimateDetailId: EstimateDetailID.toString(),
    });

    return this.baseApiService.getHeaders(API_URLS.CLOUSER.TIMESHEET_LIST, {
      headers,
    });
  }

  completeJobOrder(estimateDetailDto: EstimateDetailDto): Observable<any> {
    return this.baseApiService.post(
      API_URLS.CLOUSER.COMPLETEJOBOREDER,
      estimateDetailDto
    );
  }

  deleteJobOrder(estimateDetailDto: EstimateDetailDto): Observable<any> {
    return this.baseApiService.deleteWithBody(
      API_URLS.WORKJOBORDER.DELETE_JOBORDER,
      undefined,
      undefined,
      estimateDetailDto
    );
  }

  InsertTimeSheet(timeSheet: TimeSheetDTO): Observable<any> {
    return this.baseApiService.post(
      API_URLS.CLOUSER.INSERTTIMESHEET,
      timeSheet
    );
  }

  // deleteJobOrder(EstimateDetail: EstimateDetailDto): Observable<any> {
  //   return this.baseApiService.get(API_URLS.WORKJOBORDER.DELETE_JOBORDER);
  // }
}
