import { CommonModule } from "@angular/common";
import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../../../services/wojo.service";
import { ForemanData } from "../../models/model.interface";
import { ReassignService } from "../../../../services/reassign.service";
import { ActivatedRoute } from "@angular/router";
 
@Component({
  selector: "app-job-order-reassign",
  standalone: true,
  imports: [FormsModule, CommonModule, NzIconModule],
  templateUrl: "./job-order-reassign.component.html",
  styleUrl: "./job-order-reassign.component.css",
})
export class JobOrderReassignComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  @Input()
  showReassignPanel: boolean = false;
  @Input()
  JobOrder: any;
  private destroy$ = new Subject<void>();
  ForemanData: ForemanData[] = [];
  selectedForemanId: string = "";
  damageData: any[] = [];
  jobOrderData: any[] = [];
  EstimateID: number = 0;
 
  onForemanChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedForemanId = selectElement.value;
  }
 
  constructor(
    public inject: Injector,
    private reassignService: ReassignService,
    private workjoborderService: WorkJobOrderService,
    private route: ActivatedRoute
  ) {
    super(inject);
    this.getForeManData();
  }
 
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.EstimateID = params["id"];
    });

    this.getForeManData();
    this.getDamageType();

    if (Array.isArray(this.JobOrder)) {
      const selectedJobOrders = this.JobOrder
        .filter((item: any) => item.selected)
        .map((item: any) => item.JobOrder);
      this.EstimateID = selectedJobOrders[0].EstimateID;
    }
  }
 
  ngOnDestroy(): void {}
 
  hideReassignPanel() {}
 
  reassignJobOrders() {
    this.ReasssignJobOrder();
  }
 
  getForeManData(): void {
    const siteID = 4;
    this.reassignService
      .getStaffDetails(siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: ForemanData[]) => {
          this.ForemanData = data;
        },
        error: (error: Error) => {
          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "getForeManData"
          );
        },
      });
  }
 
  getDamageType(): void {
    this.reassignService
      .getDamageData()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          debugger;
          this.damageData = data;
        },
        error: (error: Error) => {
          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "getDamageType"
          );
        },
      });
  }
 
  ReasssignJobOrder() {
    const data = {
      EstimateId: this.EstimateID,
      JONo: this.JobOrder.JobOrder,
      EstimateDtlID: this.selectedForemanId,
      StaffId: this.selectedForemanId,
    };
 
    this.workjoborderService
      .reAssignJobOrder(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {},
        error: (error: Error) => {
          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "ReasssignJobOrder"
          );
        },
      });
  }
}