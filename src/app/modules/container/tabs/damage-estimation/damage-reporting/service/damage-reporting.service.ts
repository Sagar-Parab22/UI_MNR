import { Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { Observable, Subject, takeUntil } from "rxjs";
import { API_URLS } from "../../../../../../shared/constants/constants";
import { HttpClient, HttpHeaders } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class DamageReportingService {
  private destroy$ = new Subject<void>();
  private partData = new Subject<any>();

  constructor(
    private baseApiService: BaseApiService,
    private http: HttpClient
  ) {}

  getLocationCode(SiteID: number, LocationCode: string): Observable<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["SiteID"] = SiteID.toString();
    headersObj["LocationCode"] = LocationCode;
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.LOCATION_CODE,
      headersObj
    );
  }

  GetComponentCode(
    SiteID: number,
    LocationCode: string,
    ComponentCode: string
  ): Observable<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["SiteID"] = SiteID.toString();
    headersObj["LocationCode"] = LocationCode;
    headersObj["ComponentCode"] = ComponentCode;

    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.COMPONENT_CODE,
      headersObj
    );
  }

  getDamageType(DamageType: string): Observable<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["DamageType"] = DamageType;
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.DAMAGE_TYPE,
      headersObj
    );
  }

  getRepairType(RepairTypeItem: string): Observable<any> {
    const headersObj: { [key: string]: string } = {};

    headersObj["RepairTypeItem"] = RepairTypeItem;
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.REPAIR_TYPE,
      headersObj
    );
  }

  GetResponsible(Responsible: string): Observable<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["LovType"] = Responsible;
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.RESPONSIBLE_TYPE,
      headersObj
    );
  }

  GetUOM(): Observable<any> {
    return this.baseApiService.get(API_URLS.ESTIMATION_CREATION.UOM);
  }

  GetRepairModeCode(
    OperatorID: number,
    Text: string,
    IsLiveReefer: string,
    EstimateId: number,
    LocationCode: string,
    SiteID: number
  ) {
    const headersObj: { [key: string]: string } = {};
    headersObj["OperatorId"] = OperatorID.toString();
    headersObj["Text"] = Text;
    headersObj["IsLiveReefer"] = IsLiveReefer;
    headersObj["EstimateId"] = EstimateId.toString();
    headersObj["LocationCode"] = LocationCode;
    headersObj["SiteID"] = SiteID.toString();

    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.REPAIRMODE_CODE,
      headersObj
    );
  }

  submitEstimate(payload: any): Observable<any> {
    return this.http.post(API_URLS.EST_CREATE.ADD_ESTIMATION, payload);
  }

  getRepairSetItemDetails(headersObj: {
    [key: string]: string;
  }): Observable<any> {
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.REPAIR_SETITEM_DETAILS,
      headersObj
    );
  }

  getEstimateDoneBy(): Observable<any> {
    return this.baseApiService.getWithHeaders(
      API_URLS.EST_CREATE.ESTIMATION_DONE_BY,
      { SiteID: "4" }
    );
  }

  getManufactureName(): Observable<any> {
    return this.baseApiService.getWithHeaders(
      API_URLS.ESTIMATION_CREATION.MANUFACTURE_NAME,
      { SiteID: "4" }
    );
  }

  ///////////// code for damage estimation ///
  // setPartData(partData: any) {
  //   this.partData.next(partData);
  //   console.log(partData);
  // }

  // getPartData(): Observable<any> {
  //   return this.partData.asObservable();
  // }

  deleteEstimate(
    EstiamteId: number,
    SiteID: number,
    CrtBy: number,
    EstimateStatus: string
  ): Observable<any> {
    const headersObj: { [key: string]: string } = {};
    headersObj["EstimateID"] = EstiamteId.toString();
    headersObj["SiteID"] = SiteID.toString();
    headersObj["CrtBy"] = CrtBy.toString();
    headersObj["EstimateStatus"] = EstimateStatus;

    return this.baseApiService.deleteWithHeaders(
      API_URLS.ESTIMATION_CREATION.DELETE_ESTIMATE,
      headersObj
    );
  }

  printEstimate(EstiamteId: number, SiteID: number): void {
    const headers = new HttpHeaders({
      EstimateID: EstiamteId.toString(),
      SiteID: SiteID.toString(),
    });

    this.http
      .post(API_URLS.ESTIMATION_CREATION.PRINT_ESTIMATE, null, {
        headers: headers,
        responseType: "blob",
      })
      .subscribe(
        (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "EstimatePrint.pdf";
          a.click();
          window.URL.revokeObjectURL(url);
        },
        (error) => {
          console.error("Download failed", error);
        }
      );
  }

  printWorkOrder(EstiamteId: number, SiteID: number): void {
    const headers = new HttpHeaders({
      EstimateID: EstiamteId.toString(),
      SiteID: SiteID.toString(),
    });
 
    this.http
      .post(API_URLS.ESTIMATION_CREATION.PRINT_WORKORDER, null, {
        headers: headers,
        responseType: "blob",
      })
      .subscribe(
        (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "workOrder.pdf";
          a.click();
          window.URL.revokeObjectURL(url);
        },
        (error) => {
          console.error("Download failed", error);
        }
      );
  }
 
}
