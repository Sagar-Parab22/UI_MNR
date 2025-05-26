import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ClouserService } from "../../../../services/clouser.service";
import { EstimateDetails, JobOrder } from "../../models/model.interface";
import { CommonModule } from "@angular/common";
import { ClosureSharedService } from "../../services/sharedService.service";

@Component({
  selector: "app-closure-item",
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: "./closure-item.component.html",
  styleUrl: "./closure-item.component.css",
})
export class ClosureItemComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  @Input() index!: number;
  private destroy$ = new Subject<void>();
  jobOrderData: EstimateDetails;
  pendingJobOrderCompletionList: JobOrder;
  reassignJobOrderList: any;
  timeSheet: any;
  ClosureForm!: FormGroup;
  check: boolean;

  constructor(
    public inject: Injector,
    private fb: FormBuilder,
    private clouserService: ClouserService,
    private closureSharedService: ClosureSharedService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.ClosureForm = this.fb.group({});
    this.fillAllJobOrders();
  }

  fillAllJobOrders(): void {
    const estimateID = 59;
    const siteID = 4;
    debugger;
    this.clouserService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          if (Array.isArray(data) && data.length > 0) {
            this.jobOrderData = data[this.index];
            this.getPendingJobOrderCompletionList(
              this.jobOrderData.EstimateID,
              4 // TODO
            );
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "fillAllJobOrders"
          );
        },
      });
  }

  getPendingJobOrderCompletionList(estimateID: number, siteID: number): void {
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          if (Array.isArray(data) && data.length > 0) {
            this.pendingJobOrderCompletionList = data[this.index];
            this.getReassignJobOrderList(
              4,
              this.pendingJobOrderCompletionList.StaffId,
              this.jobOrderData.EstimateDetailID,
              this.pendingJobOrderCompletionList.JONumber
            );
            this.getTimeSheet(
              this.pendingJobOrderCompletionList.StaffId,
              this.pendingJobOrderCompletionList.JONumber
            );
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getPendingJobOrderCompletionList"
          );
        },
      });
  }

  getReassignJobOrderList(
    siteID: number = 4,
    staffId: number,
    EstimateDtlID: number,
    JONo: string
  ): void {
    this.clouserService
      .getReassignJobOrderList(staffId, siteID, EstimateDtlID, JONo)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          this.reassignJobOrderList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getReassignJobOrderList"
          );
        },
      });
  }

  getTimeSheet(staffId: number, JobNumber: string): void {
    this.clouserService
      .getTimeSheet(JobNumber, staffId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          this.timeSheet = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getTimeSheet"
          );
        },
      });
  }

  setData() {
    this.closureSharedService.setData(this.pendingJobOrderCompletionList);
  }

  onCheckboxChange(event: any) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.check = isChecked;
    if (isChecked) this.setData();
    else this.closureSharedService.removeDataByIndex(this.index);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
