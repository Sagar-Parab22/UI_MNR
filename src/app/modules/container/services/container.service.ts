import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import {
  Observable,
  takeUntil,
  Subject,
  BehaviorSubject,
  switchMap,
  tap,
  of,
} from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import {
  EstimateTransactionDto,
  EstimateTransactionResponse,
} from "../models/estimation-creation/estimation_creation.interface";
import { environment } from "../../../../environment/environment";
import { ActivatedRoute } from "@angular/router";

@Injectable({
  providedIn: "root",
})
export class ContainerService {
  http = inject(HttpClient);
  ContainerNo: string;
  private containerDataSubject = new BehaviorSubject<any>(null);
  containerData$ = this.containerDataSubject.asObservable();
  private destroy$ = new Subject<void>();
  approveStatus: boolean = false;
  WoJobStatus: boolean = false;
  EstimationID: any;
  estimateStatus: string = "";

  constructor(
    private baseApiService: BaseApiService,
    private route: ActivatedRoute
  ) {}

  getDepotContainer(): Observable<any[]> {
    const params = new HttpParams()
      .set("GeoId", environment.GeoId)
      .set("Row", "50")
      .set("ContainerNo", "");
    return this.http.get<any[]>(`${environment.DMSUrl}`, { params });
  }

  getContainerDetailsByNumber(containerno: string): Observable<any> {
    const params = new HttpParams()
      .set("containerno", containerno)
      .set("GeoId", environment.GeoId)
      .set("Row", "0");
    return this.http.get<any>(`${environment.DMSUrl}`, { params });
  }

  searchContainers(query: string): Observable<any[]> {
    const params = new HttpParams()
      .set("GeoId", environment.GeoId)
      .set("Row", "0")
      .set("ContainerNo", query);
    return this.http.get<any[]>(`${environment.DMSUrl}`, { params });
  }

  // getContainerById(ContainerNo: any): Observable<any> {
  //    ;
  //   return this.http.get<any>(`${this.apiUrl}`, {
  //     params: new HttpParams()
  //       .set("ContainerNo", ContainerNo)
  //       .set("GeoId", "50"),
  //   });
  // }

  getDepotContainers(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
      EstimateID: "0",
      IsStandAlone: "false",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.DEPOT_CONTAINER, {
      headers,
    });
  }

  getEstimationStatus(): Observable<any[]> {
    const headers = new HttpHeaders({
      LovType: "EstimationStatus",
    });
    return this.baseApiService.getHeaders(
      API_URLS.EST_CREATE.ESTIMATION_STATUS,
      {
        headers,
      }
    );
  } // getDepotContainer(): Observable<any[]> {
  //   const headers = new HttpHeaders({
  //     SiteID: "4",
  //     EstimateID: "0",
  //     IsStandAlone: "true",
  //   });
  //   return this.baseApiService.getHeaders(API_URLS.EST_CREATE.DEPOT_CONTAINER, {
  //     headers,
  //   });
  // }

  getEstimateApproveStatus(estimateID: number): Observable<any> {
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_APPROVAL.ESTIMATE_APPROVE_STATUS,
      { SiteID: "4", EstimateID: estimateID.toString() }
    );
  }

  getContainerById(EstimateID: any): Observable<any> {
    const headers = new HttpHeaders({
      SiteID: "4",
      EstimateID: EstimateID,
      IsStandAlone: "false",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.DEPOT_CONTAINER, {
      headers,
    });
  }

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

  getGrade(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.GRADE, {
      headers,
    });
  }

  getPendingEstimates(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ESTIMATIONS, {
      headers,
    });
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
    return this.baseApiService.getWithHeaders(
      API_URLS.EST_CREATE.ESTIMATION_LIST,
      { SiteID: "4" }
    );
  }

  getCurrency(): Observable<any> {
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.CURRENCY_LIST,
      { SiteID: "4", isPart: "0" }
    );
  }

  getByContainerData(): Observable<any> {
    return this.route.queryParams.pipe(
      switchMap((params) => {
        const containerId = params["id"];
        if (Number(containerId) > 0) {
          return this.getByContainer(containerId, "true").pipe(
            tap((data) => {
              this.containerDataSubject.next(data[0]);
            })
          );
        }
        return of(null);
      })
    );
  }

  getByContainer(id: any, isStandAlone: any): Observable<any[]> {
    this.EstimationID = id;
    const headers = new HttpHeaders({
      SiteID: "4",
      EstimateID: this.EstimationID.toString(),
      IsStandAlone: isStandAlone?.toString(), // ✅ Convert boolean to string
    });

    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.DEPOT_CONTAINER, {
      headers,
    });
  }

  addDepotContainer(payload: any): Observable<any[]> {
    return this.baseApiService.post<typeof payload, any[]>(
      API_URLS.EST_CREATE.ADD_DEPOT_CONTAINER,
      payload
    );
  }

  uploadImage(fileName: string, id: any): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      EstimateID: id,
    });
    return this.http.post(
      API_URLS.EST_CREATE.UPLOAD_IMAGE,
      {
        fileName: fileName,
      },
      // JSON.stringify(base64),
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

  IsEstimateApproved(estimateID: number) {
    this.getEstimateApproveStatus(estimateID).subscribe((res: any) => {
      if (res && res.length > 0) {
        if (res[0].Status === "A") {
          this.approveStatus = true;
        }
        if (res[0].Status === "N") {
          this.approveStatus = false;
        }
        if (res[0].JobOrderStatus === "C") {
          this.WoJobStatus = false;
        }
        if (res[0].JobOrderStatus === "P") {
          this.WoJobStatus = true;
        }

        // this.damageReportingType = res.Type;
      }
    });
  }

  addScreenEstimateStatus(payload: any): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      SiteID: payload.siteId.toString(),
      EstimateID: payload.estimateId.toString(),
      ScreenName: payload.screenName || "",
      UserID: payload.userId.toString(),
    });
    return this.baseApiService.posts(
      API_URLS.EST_CREATE.SCREEN_ESTIMATE_STATUS,
      payload,
      { headers }
    );
  }

  getScreenEstimateStatus(estimateid: any): Observable<any> {
    const headers = new HttpHeaders({
      EstimateID: estimateid,
    });
    return this.baseApiService.getHeaders(
      API_URLS.EST_CREATE.SCREEN_ESTIMATE_STATUS_ID,
      { headers }
    );
  }
}
