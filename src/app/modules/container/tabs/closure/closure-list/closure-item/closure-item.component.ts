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
          this.jobOrderData = data;
          this.getPendingJobOrderCompletionList();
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

  getPendingJobOrderCompletionList(): void {
    const estimateID = 59;
    const siteID = 4;
    debugger;
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          if (Array.isArray(data) && data.length > 0) {
            this.pendingJobOrderCompletionList = data[this.index];
            // this.getReassignJobOrderList();
            // this.getTimeSheet();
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

  getReassignJobOrderList(data: any): void {
    const siteID = 4;
    const staffId = 1;
    const EstiamteDtlID = 1;
    const JobNumber: string = "";

    this.clouserService
      .getReassignJobOrderList(staffId, siteID, EstiamteDtlID, JobNumber)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.pendingJobOrderCompletionList = data;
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

  getTimeSheet(data: any): void {
    const staffId = 1;
    const JobNumber: string = "";
    this.clouserService
      .getTimeSheet(JobNumber, staffId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.pendingJobOrderCompletionList = data;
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
