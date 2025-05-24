import { CommonModule } from "@angular/common";
import { Component, inject, Injector } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs/internal/Subject";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { EstimateJob } from "../models/model.interface";

@Component({
  selector: "app-job-order",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: "./job-order.component.html",
  styleUrl: "./job-order.component.css",
})
export class JobOrderComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  showForm: boolean = true;
  jobOrder: EstimateJob;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  JobOrderForm!: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService
  ) {
    super(inject);
    this.JobOrderForm = this.fb.group({});
  }

  ngOnInit(): void {
    const estimateID: number = 59;
    const siteID: number = 4;
    debugger;
    this.orderService
      .getJobOrder(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          // this.jobOrder = data;
          // this.JobOrderForm.patchValue(this.jobOrder);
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
