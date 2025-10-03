import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable, Subject } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { ActivatedRoute, Router } from "@angular/router";
import { takeUntil } from "rxjs";
import {
  Estimate,
  JobOrderDetail,
} from "../tabs/wojo-orders/models/model.interface";
import { SharedDataService2 } from "../../../shared/service/shared-data2.service";
import { ContainerService } from "./container.service";

@Injectable({
  providedIn: "root",
})
export class WorkJobOrderService {
  private destroy$ = new Subject<void>();

  EstimationID: number = 0;
  siteID: number = 4;
  userCrtBy: any;

  workOrder: Estimate | null = null;
  foremanData: any[] = [];
  repairItem: JobOrderDetail[] = [];

  constructor(
    private baseApiService: BaseApiService,
    private route: ActivatedRoute,
    private sharedService2: SharedDataService2,
    private containerService: ContainerService,
    private router: Router
  ) {}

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

  getJobOrder(estimateID: number, siteID: number): Observable<any> {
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
    return this.baseApiService.posts(
      API_URLS.WORKJOBORDER.UPDATE_JOBORDER,
      joborderBody,
      { headers }
    );
  }

  updateConsumedIssuance(data: any): Observable<any> {
    return this.baseApiService.posts(
      `${API_URLS.WORKJOBORDER.UPDATE_CONSUMED_ISSUANCE}`,
      data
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

  getReassignStaffName(estimateId: number): Observable<any> {
    debugger;
    const headersObj: { [key: string]: string } = {};
    headersObj["estimateId"] = estimateId.toString();
    return this.baseApiService.getWithHeaders(
      API_URLS.CLOUSER.GETREASSIGNSTAFFNAME,
      headersObj
    );
  }

  reAssignJobOrder(data: any): Observable<any> {
    return this.baseApiService.posts(
      API_URLS.WORKJOBORDER.REASSIGNWORKORDER,
      data
    );
  }

  //// All Work Order Details ///

  getWorkOrderData() {
    this.route.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimationID = containerId;
    });

    const estimateID: number = this.EstimationID;
    this.getPendingWorkOrderDetails(estimateID, this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];

            this.getRepairSetItemDetail();
          }
        },
        error: (error) => {},
      });
  }

  getRepairSetItemDetail() {
    const data = {
      siteID: 4,
      RepairModeCode: this.workOrder?.ModeCodeDescription,
      ISOSizeTypeId: this.workOrder?.ISOSizeTypeId,
      OperatorId: this.workOrder?.OperatorId,
      EstimateId: this.workOrder?.EstimateID,
    };
    this.getRepairSetItemDetails(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          // this = data
          //   .filter((item: any) => item.PartCode !== null)
          //   .map((item: any) => ({
          //     ...item,
          //     IsEditable: false,
          //   }));
        },
        error: () => {},
      });
  }

  getJobOrderData() {
    this.getStaffDetails(this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.foremanData = data;
        },
        error: (error) => {},
      });
  }

  getSpDetailsData() {
    const EstiamteID: number = this.EstimationID;

    this.getSpDetails(EstiamteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.repairItem = data.map((item: any) => ({
              ...item,
              IsEditable: false,
            }));
          }
        },
        error: () => {},
      });
  }

  deleteWorkOrderData() {
    const EstiamteID = this.EstimationID;

    this.deleteWorkOrder(EstiamteID, this.siteID).subscribe({
      next: (response) => {
        console.log("✅ Work Order Deleted:", response);

        const message =
          response.description || "Work Order Deleted Successfully.";
        this.sharedService2.setStatusMessage(message, "success");

        // Prepare payload
        const payload = {
          siteId: this.siteID,
          estimateId: EstiamteID,
          screenName: "DamageReporting",
          userId: this.userCrtBy ?? 0,
        };

        console.log("🔹 Calling addScreenEstimateStatus", payload);

        // 🔹 Chain API call properly
        this.containerService.addScreenEstimateStatus(payload).subscribe({
          next: (res) => {
            this.router.navigate(["/container"]);
          },
          error: (err) => {
            this.router.navigate(["/container"]);
          },
        });
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
      },
    });
  }

  //// All Job Order Details ///
}
