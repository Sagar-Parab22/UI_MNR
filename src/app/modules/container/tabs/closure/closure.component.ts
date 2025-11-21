import {
  Component,
  EventEmitter,
  Injector,
  OnDestroy,
  OnInit,
  Output,
  inject,
} from "@angular/core";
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
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-closure",
  standalone: true,
  imports: [
    NzIconModule,
    ReactiveFormsModule,
    ClosureItemComponent,
    CommonModule,
    NgFor,
    StatusMessageComponent,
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
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  constructor(
    public inject: Injector,
    private fb: FormBuilder,
    private clouserService: ClouserService,
    public sharedService2: SharedDataService2
  ) {
    super(inject);
  }
  ngOnInit(): void {
    this.ClosureForm = this.fb.group({});
    this.getPendingJobOrderCompletionList();

    this.sharedService2.statusMessage$
      .pipe(takeUntil(this.destroy$))
      .subscribe((message) => {
        this.statusMessage = message;

        if (message) {
          setTimeout(() => {
            this.statusMessage = null;
            this.sharedService2.setStatusMessage(null);
          }, 3000);
        }
      });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });
  }

  getPendingJobOrderCompletionList(): void {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimateID = containerId;
    });
    const estimateID = Number(this.EstimateID);
    const siteID = 4;
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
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
