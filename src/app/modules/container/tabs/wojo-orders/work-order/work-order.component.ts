import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { Subject } from "rxjs/internal/Subject";
import { takeUntil } from "rxjs";
import {
  Estimate,
  JobOrderDetail,
  RepairItem,
} from "../models/model.interface";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Router, ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-work-order",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule, FormsModule],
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
  private activatedRoute = inject(ActivatedRoute);
  workOrder: Estimate;
  foremanData: any[] = [];
  siteID: number = 4;
  EstimationID: number = 0;
  yourValue = 0;
  maxValue = 10;
  repairItem: JobOrderDetail[] = [];
  @Output() dataSent = new EventEmitter<string>();

  WorkOrderDataView = FormGroup;

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.initializeForm();
    this.getWorkOrderData();
    this.getForeManData();
    this.getSpDetails();
  }

  initializeForm(): void {
    this.WorkOrderForm = this.fb.group({
      EstimateID: [null],
      ContainerNo: [""],
      OPR: [""],
      ISOSzType: [""],
      Number: [""],
      LongName: [""],
      EstimateStatus: [""],
      Code: [""],
      DIMValue: [""],
      OperatorSizeType: [""],
      EIRNo: [""],
      InFlowDt: [""],
      CSCPlateNo: [""],
      ContMfgYear: [""],
      ContPayload: [0],
      ContTareWeight: [0],
      ACEPNo: [""],
      RepairStaffName: [""],
      EstimateCompletedOn: [""], // Adapted key without space
      EstimateSendBy: [""],
      SentOn: [""],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      TotalCharges: [0],
      ApprovedBy: [""],
      ApprovedTime: [""],
      CrtByTokenID: [null],
      EstimateCreatedDate: [""],
      EDILogCreatedDate: [""],
      Name: [""],
      OperatorId: [null],
      ISOSizeTypeId: [null],
      ModeCodeDescription: [""],
    });
  }

  private getWorkOrderData() {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimationID = containerId;
    });

    const estimateID: number = this.EstimationID;
    const siteID: number = 4;
    this.orderService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.WorkOrderForm.patchValue({
              ApprovedTime: this.workOrder.ApprovedTime,
              EstimateSendBy: this.workOrder.EstimateSendBy,
              EstimateStatus: this.workOrder.EstimateStatus,
              EstimateCompletedOn: this.workOrder.EstimateCompletedOn,
              EstimateID: this.workOrder.EstimateID,
            });
            this.getRepairSetItemDetail();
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
  }

  getSpDetails() {
    const EstiamteID: number = this.EstimationID;

    this.orderService
      .getSpDetails(EstiamteID)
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
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "ngOnInit"
          );
        },
      });
  }

  getRepairSetItemDetail() {
    const data = {
      siteID: this.siteID,
      RepairModeCode: this.workOrder?.ModeCodeDescription,
      ISOSizeTypeId: this.workOrder?.ISOSizeTypeId,
      OperatorId: this.workOrder?.OperatorId,
      EstimateId: this.WorkOrderForm.get("EstimateID")?.value,
    };
    this.orderService
      .getRepairSetItemDetails(data)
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
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getRepairSetItemDetail"
          );
        },
      });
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

  validateValue(item: any) {
    if (item.issuanceQty > item.reservedQty) {
      item.issuanceQty = item.reservedQty;
    }
    if (item.issuanceQty < 0) {
      item.issuanceQty = 0;
    }
  }

  toggleEdit(item: any) {
    item.IsEditable = !item.IsEditable;
  }

  onForemanChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.dataSent.emit(selectElement.value);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
