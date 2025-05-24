import { CommonModule } from "@angular/common";
import { Component, inject, Injector, OnDestroy, OnInit } from "@angular/core";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { Subject } from "rxjs/internal/Subject";
import { takeUntil } from "rxjs";
import { EstimateDetailDTO } from "../models/model.interface";
import { NzIconModule } from "ng-zorro-antd/icon";

@Component({
  selector: "app-work-order",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule],
  templateUrl: "./work-order.component.html",
  styleUrl: "./work-order.component.css",
})
export class WorkOrderComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  WorkOrderForm!: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  workOrder: EstimateDetailDTO;
  foremanData: any[] = [];
  siteID: number = 4;

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService
  ) {
    super(inject);
    this.WorkOrderForm = this.fb.group({
      ACEPNo: ["-"],
      ApprovedBy: ["-"],
      ApprovedTime: ["-"],
      CSCPlateNo: ["-"],
      Code: ["-"],
      ContMfgYear: ["-"],
      ContPayload: [0],
      ContTareWeight: [0],
      ContainerNo: ["-"],
      CrtByTokenID: [null],
      DIMValue: ["-"],
      EDILogCreatedDate: [null],
      EIRNo: ["-"],
      EstimateCompletedOn: ["-"],
      EstimateCreatedDate: ["-"],
      EstimateID: [0],
      EstimateSendBy: ["-"],
      EstimateStatus: ["-"],
      ISOSzType: ["-"],
      InFlowDt: ["-"],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      LongName: [null],
      Number: ["-"],
      OPR: ["-"],
      OperatorSizeType: ["-"],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      RepairStaffName: ["-"],
      SentOn: ["-"],
      TotalCharges: [0],
    });
  }

  ngOnInit(): void {
    const estimateID: number = 59;
    const siteID: number = 4;
    this.orderService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.workOrder && this.WorkOrderForm.patchValue(this.workOrder);
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "ngOnInit"
          );
        },
      });
    this.getForeManData();
  }

  getForeManData(): void {
    this.orderService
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
