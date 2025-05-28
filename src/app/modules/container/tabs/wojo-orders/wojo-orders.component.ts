import { Component, EventEmitter, Injector, Output } from "@angular/core";
import { WorkOrderComponent } from "./work-order/work-order.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { JobOrderListComponent } from "./job-order/job-order-list/job-order-list.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderService } from "./services/shared_data.service";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../services/wojo.service";
import { from } from "rxjs/internal/observable/from";
import { mergeMap } from "rxjs/internal/operators/mergeMap";
import { tap } from "rxjs/internal/operators/tap";
import { catchError } from "rxjs/internal/operators/catchError";
import { take } from "rxjs/internal/operators/take";
import { filter, of } from "rxjs";

@Component({
  selector: "app-wojo-orders",
  standalone: true,
  imports: [
    WorkOrderComponent,
    FormsModule,
    CommonModule,
    JobOrderListComponent,
    NzIconModule,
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

  updateJobOrderFlagChange(event: boolean) {
    this.updateJobOrderFlag = event;
  }

  constructor(
    private sharedData: JobOrderService,
    public inject: Injector,
    private workjoborderService: WorkJobOrderService
  ) {
    super(inject);
  }

  updateJobOrder(): void {
    debugger;
    this.sharedData.data$
      .pipe(
        take(1),
        filter((value) => Array.isArray(value) && value.length > 0),
        mergeMap((jobOrders) => {
          const records = jobOrders.map(({ index, ...rest }: any) => rest);

          debugger;
          return from(records).pipe(
            mergeMap((job) => {
              const data = {
                GeoId: 4,
                EstimateID: 59,
                StaffId: job.AssignedTo,
                Json_Values: [job],
                CrtBy: 4,
              };

              return this.workjoborderService.updatejoborder(data).pipe(
                tap((res) => {
                  this.logger?.info(
                    "Successfully updating job order",
                    res,
                    this.constructor.name
                  );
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
            }, 2) // Process 2 updates in parallel
          );
        })
      )
      .subscribe({
        complete: () => this.logger?.info("All job orders processed"),
      });
  }

  deleteWorkOrder() {
    const EstiamteID = 59;
    const SiteID = 4;
    this.workjoborderService.deleteWorkOrder(EstiamteID, SiteID).subscribe({
      next: (res) => {
        debugger;
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "deleteWorkOrder"
        );
      },
    });
  }

  deleteJobOrder(): void {
    this.sharedData.data$.subscribe({
      next: (value) => {
        this.jobOrderData = value;

        if (Array.isArray(this.jobOrderData) && this.jobOrderData.length < 0)
          return;

        from(value)
          .pipe(
            mergeMap(({ index, ...jobOrder }) => {
              const data = {
                EstimateId: 59,
                JONo: jobOrder?.JobNo,
                EstimateDtlID: jobOrder?.EstimateDtlId,
                StaffId: jobOrder?.AssignedTo,
              };
              return this.workjoborderService.deleteJobOrder(data).pipe(
                tap((res) => console.log("Updated:", res)),
                catchError((err) => {
                  debugger;
                  this.logger?.error(
                    "Error updating job order:",
                    err,
                    this.constructor.name,
                    "deleteJobOrder"
                  );
                  return [];
                })
              );
            }, 2)
          )
          .subscribe({
            complete: () => this.logger?.info("Job order deleted"),
          });
      },
    });
  }

  onWorkOrderData($event: string) {
    this.childData = $event;
  }

  updateWorkOrderData() {
    debugger;
    const data = {
      GeoId: 4,
      EstimateID: 59,
      StaffId: this.childData,
      CrtBy: 4,
    };
    this.workjoborderService.updatejoborder(data).subscribe({
      next: (res) => {
        debugger;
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

  showReAssign() {
    this.reAssignFlag = true;
  }
}
