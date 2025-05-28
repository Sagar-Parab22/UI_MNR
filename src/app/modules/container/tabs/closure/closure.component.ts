import { Component, EventEmitter, Injector, OnDestroy, OnInit, Output, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { ClouserService } from "../../services/clouser.service";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs/internal/Subject";
import { EstimateDetails, JobOrder } from "./models/model.interface";
import { ClosureItemComponent } from "./closure-list/closure-item/closure-item.component";
import { CommonModule, NgFor } from "@angular/common";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-closure",
  standalone: true,
  imports: [
    NzIconModule,
    ReactiveFormsModule,
    ClosureItemComponent,
    CommonModule,
    NgFor,
  ],
  templateUrl: "./closure.component.html",
  styleUrl: "./closure.component.css",
})
export class ClosureComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  ClosureForm: FormGroup;
  private destroy$ = new Subject<void>();
  private activatedRoute = inject(ActivatedRoute);
  jobOrderData: EstimateDetails;
  pendingJobOrderCompletionList: JobOrder[] = [];
  EstimateID: number;
  @Output() submitted = new EventEmitter<void>();

  constructor(
    public inject: Injector,
    private fb: FormBuilder,
    private clouserService: ClouserService
  ) {
    super(inject);
  }
  ngOnInit(): void {
    this.ClosureForm = this.fb.group({});
    this.getPendingJobOrderCompletionList();
  }

  getPendingJobOrderCompletionList(): void {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimateID = containerId;
    });
    const estimateID = this.EstimateID;
    const siteID = 4;
    debugger;
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.pendingJobOrderCompletionList = data;
          console.log(this.pendingJobOrderCompletionList);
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

  completeJobOrder() {}
  onDelete() {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
