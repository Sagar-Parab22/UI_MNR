import { CommonModule } from "@angular/common";
import {
  Component,
  Injector,
  Input,
  ViewChild,
  OnInit,
  OnDestroy,
  EventEmitter,
  Output,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderComponent } from "../job-order.component";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../../../services/wojo.service";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-job-order-list",
  standalone: true,
  imports: [FormsModule, CommonModule, NzIconModule, JobOrderComponent],
  templateUrl: "./job-order-list.component.html",
  styleUrl: "./job-order-list.component.css",
})
export class JobOrderListComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  @Input()
  showReassignPanel: boolean = false;
  showWorkOrder = false;
  private destroy$ = new Subject<void>();
  jobOrder: any[] = [];
  selectedJobOrders: any[] = [];
  jobOrderId: any;
  index!: number;
  jo = { show: false };
  @ViewChild("childRef") childComponent!: JobOrderComponent;
  @Output() totalChange = new EventEmitter<number>();
  estimateId: number;

  toggleWorkOrder(): void {
    this.showWorkOrder = !this.showWorkOrder;
  }

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private route: ActivatedRoute
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        this.estimateId = params["id"];
        this.getJobOrderData();
      });
  }

  getJobOrderData() {
    this.orderService
      .getJobOrder(this.estimateId, 4)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.jobOrder = Array.isArray(data) ? data : [];
          this.totalChange.emit(this.jobOrder.length); // << emit here
        },
        error: (error) => {
          this.totalChange.emit(0); // << keep parent consistent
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
