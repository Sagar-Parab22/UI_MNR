import {
  Component,
  EventEmitter,
  Injector,
  Output,
  OnInit,
  OnDestroy,
  inject,
  ViewChild,
} from "@angular/core";
import { WorkOrderComponent } from "./work-order/work-order.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { JobOrderListComponent } from "./job-order/job-order-list/job-order-list.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderService } from "./services/shared_data.service";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../services/wojo.service";
import { from, filter, of, takeUntil, Subject } from "rxjs";
import { ActivatedRoute, Router } from "@angular/router";
import { mergeMap } from "rxjs/internal/operators/mergeMap";
import { tap } from "rxjs/internal/operators/tap";
import { catchError } from "rxjs/internal/operators/catchError";
import { take } from "rxjs/internal/operators/take";
import { Route } from "@angular/router";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";
import { DamageReportingService } from "../damage-estimation/damage-reporting/service/damage-reporting.service";
import { ContainerService } from "../../services/container.service";

@Component({
  selector: "app-wojo-orders",
  standalone: true,
  imports: [
    WorkOrderComponent,
    FormsModule,
    CommonModule,
    JobOrderListComponent,
    NzIconModule,
    StatusMessageComponent,
  ],
  templateUrl: "./wojo-orders.component.html",
  styleUrl: "./wojo-orders.component.css",
})
export class WojoOrdersComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  selectedOrderType: string = "work";
  updateJobOrderFlag: boolean = false;
  reAssignFlag: boolean = false;
  jobOrderData: any;
  childData: string = "";
  @Output() submitted = new EventEmitter<void>();
  EstimateID: number;
  private sharedService2 = inject(SharedDataService2);
  confirmationMessage = "";
  pendingConfirmation = false;
  confirmationAction:
    | "deleteJobOrder"
    | "deleteWorkOrder"
    | "printAfterUpdate"
    | null = null;
  private destroy$ = new Subject<void>();
  estimateId: number;
  foremanData: any[] = [];
  siteID: number = 4;
  StaffIdValue: any;
  statusMessage: any;
  statusType: any;
  userCrtBy: any;
  totalJobOrders = 0;
  selectedCount = 0;
  isSubmitted = false;
  DashboardStatus: any = "";

  confirmationCallback: ((confirmed: boolean) => void) | null = null;
  updateJobOrderFlagChange(event: boolean) {
    this.updateJobOrderFlag = event;
  }

  constructor(
    private sharedData: JobOrderService,
    public inject: Injector,
    private workjoborderService: WorkJobOrderService,
    private route: ActivatedRoute,
    private router: Router,
    private damageReportingService: DamageReportingService,
    public containerService: ContainerService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userCrtBy = userDetails.ID;
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.estimateId = params["id"];
      });

    this.containerService.getScreenEstimateStatus(this.estimateId).subscribe({
      next: (res) => {
        this.DashboardStatus = (res?.DashboardStatus || res || "").trim();
      },
      error: (err) => console.error(err),
    });

    this.getForeManData();
    this.IsEstimateApproved();

    this.sharedData.data$.pipe(takeUntil(this.destroy$)).subscribe((arr) => {
      this.selectedCount = Array.isArray(arr) ? arr.length : 0;
    });

    //this.getScreenEstimateStatus();
  }

  print() {
    this.pendingConfirmation = true;
    this.confirmationAction = "printAfterUpdate";
    this.confirmationMessage = "Do you want to print the Job Order?";
  }

  onTotalJoChange(total: number) {
    this.totalJobOrders = total ?? 0;
    // Optional: if total becomes 0, also clear selected count
    if (!total) this.selectedCount = 0;
  }

  switchToJob() {
    this.selectedOrderType = "job";
    this.onTotalJoChange(0); // let UI show (0/0) until data loads
  }

  updateJobOrder(): void {
    if (
      this.selectedCount !== this.totalJobOrders ||
      this.totalJobOrders === 0
    ) {
      this.sharedService2.setStatusMessage(
        "Please select all job orders before updating.",
        "error"
      );
      return;
    }

    // your existing pipeline — only tweak: remove the `every(job => job.isChecked)` (it’s redundant now)
    this.sharedData.data$
      .pipe(
        take(1),
        filter((value) => Array.isArray(value) && value.length > 0),
        mergeMap((jobOrders) => {
          const records = jobOrders.map(({ index, ...rest }: any) => rest);

          return from(records).pipe(
            mergeMap((job) => {
              const data = {
                GeoId: 4,
                EstimateID: this.estimateId,
                StaffId: job.AssignedTo,
                Json_Values: [job],
                CrtBy: Number(this.userCrtBy),
              };

              return this.workjoborderService.updatejoborder(data).pipe(
                tap((res) => {
                  this.confirmationMessage =
                    "Do you want to print the Job Order?";
                  this.confirmationAction = "printAfterUpdate";
                  this.pendingConfirmation = true;

                  this.confirmationCallback = (confirmed: boolean) => {
                    if (!confirmed) {
                      this.submitted.emit();
                      this.containerService
                        .addScreenEstimateStatus({
                          estimateId: this.estimateId,
                          screenName: "Closure",
                          userId: Number(this.userCrtBy),
                          siteId: 4,
                        })
                        .subscribe();
                    }
                  };
                  this.containerService
                    .addScreenEstimateStatus({
                      estimateId: this.estimateId,
                      screenName: "Closure",
                      userId: Number(this.userCrtBy),
                      siteId: 4,
                    })
                    .subscribe({
                      next: (data) => {
                        console.log("data", data);
                      },
                    });
                }),
                catchError((error) => {
                  this.logger?.error(
                    "Error updating job order",
                    error,
                    this.constructor.name,
                    "updateJobOrder"
                  );
                  return of(null);
                })
              );
            }, 1)
          );
        })
      )
      .subscribe({
        complete: () => this.logger?.info("All job orders processed"),
      });
  }

  getScreenEstimateStatus() {
    if (!this.EstimateID) return;

    this.containerService
      .getScreenEstimateStatus(this.EstimateID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          const status = (
            data?.DashboardStatus ??
            data?.Status ??
            data?.status ??
            (Array.isArray(data) && data[0]?.DashboardStatus) ??
            (Array.isArray(data) && data[0]?.Status) ??
            (Array.isArray(data) && data[0]?.status) ??
            ""
          )
            .toString()
            .toUpperCase();

          this.isSubmitted = status === "C";
        },
        error: () => {
          this.isSubmitted = false;
        },
      });
  }

  deleteWorkOrder() {
    const EstiamteID = this.estimateId;
    const SiteID = 4;
    this.workjoborderService.deleteWorkOrder(EstiamteID, SiteID).subscribe({
      next: (response) => {
        const message =
          response.description || "Work Order Deleted Successfully.";
        const type = response.type === "ERROR" ? "error" : "error";
        this.sharedService2.setStatusMessage(message, type);
        this.router.navigate(["/container"]);
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/container"]);
      },
    });
  }

  deleteJobOrder(): void {
    this.sharedData.data$.pipe(take(1)).subscribe({
      next: (value) => {
        this.jobOrderData = value;

        if (
          !Array.isArray(this.jobOrderData) ||
          this.jobOrderData.length === 0
        ) {
          this.statusMessage = "No job orders to delete";
          this.statusType = "error";
          this.sharedService2.setStatusMessage(
            this.statusMessage,
            this.statusType
          );
          return;
        }

        from(this.jobOrderData)
          .pipe(
            mergeMap(({ index, ...jobOrder }) => {
              const data = {
                EstimateId: this.estimateId,
                JONo: jobOrder?.JobNo,
                EstimateDtlID: jobOrder?.EstimateDtlId,
                StaffId: jobOrder?.AssignedTo,
              };
              return this.workjoborderService.deleteJobOrder(data).pipe(
                catchError((err) => {
                  this.logger?.error(
                    "Error deleting job order:",
                    err,
                    this.constructor.name,
                    "deleteJobOrder"
                  );
                  return of({ description: "Deletion failed", type: "ERROR" });
                })
              );
            }, 2) // concurrency
          )
          .subscribe({
            complete: () => {
              const message = "Job Order Deleted Successfully.";
              const type = "success";
              this.sharedService2.setStatusMessage(message, type);
              this.router.navigate(["/container"]);
            },
          });
      },
      error: () => {
        const message = "Unable to fetch job order data.";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/container"]);
      },
    });
  }

  onWorkOrderData($event: string) {
    this.childData = $event;
  }

  onForemanChange(event: Event) {
    // const selectElement = event.target as HTMLSelectElement;
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.StaffIdValue = selectedValue;

    // this.dataSent.emit(selectElement.value);
  }

  getForeManData(): void {
    this.workjoborderService
      .getStaffDetails(this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.foremanData = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getForeManData"
          );
        },
      });
  }

  updateWorkOrderData() {
    const data = {
      GeoId: 4,
      EstimateID: this.estimateId,
      StaffId: this.StaffIdValue,
      CrtBy: Number(this.userCrtBy),
    };
    this.workjoborderService.updatejoborder(data).subscribe({
      next: (res) => {
        this.confirmationMessage = "Do you want to print the Work Order?";
        this.confirmationAction = "printAfterUpdate";
        this.pendingConfirmation = true;
        // this.submitted.emit();

        this.confirmationCallback = (confirmed: boolean) => {
          if (!confirmed) {
            this.submitted.emit();
          }
        };
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "updateJobOrder"
        );
      },
    });
  }

  IsEstimateApproved() {
    this.containerService.IsEstimateApproved(this.estimateId);
  }

  showDeleteConfirmation(action: "deleteJobOrder" | "deleteWorkOrder") {
    this.pendingConfirmation = true;
    this.confirmationAction = action;
    this.confirmationMessage =
      action === "deleteJobOrder"
        ? "Are you sure you want to delete the Job Order?"
        : "Are you sure you want to delete the Work Order?";
  }

  confirmAction() {
    this.pendingConfirmation = false;

    if (this.confirmationAction === "deleteJobOrder") {
      this.deleteJobOrder();
    } else if (this.confirmationAction === "deleteWorkOrder") {
      this.deleteWorkOrder();
    } else if (this.confirmationAction === "printAfterUpdate") {
      this.printEstimate();
      this.submitted.emit();
    }

    this.confirmationAction = null;
    if (this.confirmationCallback) {
      this.confirmationCallback(true);
      this.confirmationCallback = null;
    }
  }

  cancelAction() {
    this.pendingConfirmation = false;

    if (this.confirmationCallback) {
      this.confirmationCallback(false); // false means user declined
      this.confirmationCallback = null;
    }

    this.confirmationAction = null;
  }

  showReAssign() {
    this.reAssignFlag = true;
  }

  printEstimate() {
    this.route.queryParams.subscribe((params) => {
      this.EstimateID = params["id"];
    });
    const estimateId = Number(this.EstimateID);
    const siteId = 4;

    this.damageReportingService.printWorkOrder(estimateId, siteId);
  }

  completeStep() {
    this.submitted.emit();
    this.containerService
      .addScreenEstimateStatus({
        estimateId: this.estimateId,
        screenName: "Closure",
        userId: Number(this.userCrtBy),
        siteId: 4,
      })
      .subscribe({
        next: (data) => {
          console.log("data", data);
        },
      });
  }
}
