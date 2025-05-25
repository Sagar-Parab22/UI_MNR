import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import {
  EstimateTransactionDto,
  EstimateTransactionResponse,
} from "../models/estimation-creation/estimation_creation.interface";
import { Location } from "@angular/common";
import { environment } from "../../../../environment/environment";

@Injectable({
  providedIn: "root",
})
export class ContainerService {
  private apiUrl = environment.DMSUrl;
  http = inject(HttpClient);
  constructor(private baseApiService: BaseApiService) {}

  getDepotContainers(): Observable<any[]> {
    const params = new HttpParams()
      .set("GeoId", "50")
      .set("Row", "0")
      .set("ContainerNo", "0");
    return this.http.get<any[]>(`${this.apiUrl}`, { params });
  }

  getContainerById(ContainerNo: any): Observable<any> {
    debugger;
    return this.http.get<any>(`${this.apiUrl}`, {
      params: new HttpParams()
        .set("ContainerNo", ContainerNo)
        .set("GeoId", "50"),
    });
  }

  // updateContainer(containerData: any): Observable<any> {
  //   return this.http.put(`${this.apiUrl}/update`, containerData);
  // }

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

  uploadImage(base64: string, id: any): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      EstimateID: id,
    });
    return this.http.post(
      API_URLS.EST_CREATE.UPLOAD_IMAGE,
      JSON.stringify(base64),
      { headers }
    );
  }

  getImageOfDamageContainer(id: any): Observable<any> {
    const headers = new HttpHeaders({
      EstimateID: id,
      SiteID: "4",
    });
    return this.http.get(API_URLS.EST_CREATE.IMAGE_OF_DAMAGE_CONTAINER, {
      headers,
    });
  }
}
