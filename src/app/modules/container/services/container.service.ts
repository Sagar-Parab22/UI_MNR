import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import {
  EstimateTransactionDto,
  EstimateTransactionResponse,
} from "../models/estimation-creation/estimation_creation.interface";
import { Location } from "@angular/common";

@Injectable({
  providedIn: "root",
})
export class ContainerService {
  constructor(private baseApiService: BaseApiService) {}

  getIsoSizeType(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_TYPE, {
      headers,
    });
  }

  getIsoSizeList(estimateType: string): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
      OpsSzType: estimateType,
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_LIST, {
      headers,
    });
  }

  getQualityCode(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.QUALITY_CODE, {
      headers,
    });
  }

  getConditionCode(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.CONDITION_CODE, {
      headers,
    });
  }

  getManufacturerYears(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EST_CREATE.MANUFACTURER_YEARS);
  }

  getPendingEstimates(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(
      API_URLS.EST_CREATE.PENDING_ESTIMATES,
      { headers }
    );
  }

  getEstimateType(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EST_CREATE.ESTIMATE_TYPE);
  }

  saveContainer(
    mnrTransaction: EstimateTransactionDto
  ): Observable<EstimateTransactionResponse> {
    return this.baseApiService.post(
      API_URLS.EST_CREATE.SAVE_CONTAINER,
      mnrTransaction
    );
  }

  getOperatorCode(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.OPERATOR_CODE, {
      headers,
    });
  }

  getEstimationList(): Observable<any> {
    debugger;
    return this.baseApiService.getWithHeaders(
      API_URLS.EST_CREATE.ESTIMATION_LIST,
      { SiteID: "4" }
    );
  }

  getByContainer(id: any): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
      EstimateID: id,
      IsStandAlone: "true",
    });
    return this.baseApiService.getHeaders(
      API_URLS.EST_CREATE.GET_BY_CONTAINER,
      { headers }
    );
  }
}
