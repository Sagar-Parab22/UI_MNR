import { CommonModule } from "@angular/common";
import { Component, inject, Injector, Input } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs/internal/Subject";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import {
  Estimate,
  EstimateJob,
  ForemanData,
  JobOrderDetail,
  RepairItem,
} from "../models/model.interface";
import { JobOrderService } from "../services/shared_data.service";

@Component({
  selector: "app-job-order",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule, FormsModule],
  templateUrl: "./job-order.component.html",
  styleUrl: "./job-order.component.css",
})
export class JobOrderComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  showForm: boolean = true;
  jobOrderData: EstimateJob;
  estimateID: number = 59;
  siteID: number = 4;
  foremanData: ForemanData[] = [];
  repairItem: JobOrderDetail;
  workOrder: Estimate;

  @Input() jobOrder: any;
  @Input() index!: number;

  selectedForemanId: string = "";
  remark: string = "";

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  JobOrderForm!: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  private check: boolean = false;
  @Input() data: any;

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private sharedData: JobOrderService
  ) {
    super(inject);
    this.JobOrderForm = this.fb.group({
      AssignedTo: [""],
      CurrencyName: [""],
      Description: [""],
      EstimateDetailId: [""],
      JobOrder: [""],
      LabourHours: [0],
      LabourValue: [0],
      MaterialValue: [0],
      ModeCode: [""],
      Qty: [0],
      TotalValue: [0],
    });
  }

  ngOnInit(): void {
    this.getJobOrderData();
    this.getForeManData();
    this.getWorkOrderData();
    this.getSpDetails();
  }

  private getWorkOrderData() {
    const estimateID: number = 59;
    const siteID: number = 4;
    this.orderService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.getRepairSetItemDetail();
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getWorkOrderData"
          );
        },
      });
  }

  private getJobOrderData() {
    this.orderService
      .getJobOrder(this.estimateID, this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (
            Array.isArray(data) &&
            data.length > 0 &&
            this.index <= data.length
          ) {
            this.jobOrderData = data[this.index];
            this.jobOrderData &&
              this.JobOrderForm.patchValue(this.jobOrderData);
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getJobOrderData"
          );
        },
      });
  }

  onForemanChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedForemanId = selectElement.value;
    if (this.check) this.setData();
  }

  onTextareaInput(event: Event) {
    this.remark = (event.target as HTMLTextAreaElement).value;
    if (this.check) this.setData();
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

  getRepairSetItemDetail() {
    const data = {
      siteID: this.siteID,
      RepairModeCode: this.workOrder?.ModeCodeDescription,
      ISOSizeTypeId: this.workOrder?.ISOSizeTypeId,
      OperatorId: this.workOrder?.OperatorId,
      EstimateId: this.workOrder?.EstimateID,
    };

    this.orderService
      .getRepairSetItemDetails(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          // this.repairItem = data
          //   //.filter((item: any) => item.PartCode !== null)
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

  setData() {
    const data = {
      index: this.index,
      EstimateDtlId: this.jobOrderData?.EstimateDetailId,
      JobNo: this.jobOrderData?.JobOrder,
      AssignedTo: this.selectedForemanId,
      Remark: this.remark,
    };
    this.sharedData.setData(data);
  }

  getSpDetails() {
    const EstiamteID: number = 58;
    debugger;
    this.orderService
      .getSpDetails(EstiamteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            debugger;
            this.repairItem = data[this.index];
            this.repairItem.IsEditable = false;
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

  onCheckboxChange(event: any) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.check = isChecked;
    if (isChecked) this.setData();
    else this.sharedData.removeDataByIndex(this.index);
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
