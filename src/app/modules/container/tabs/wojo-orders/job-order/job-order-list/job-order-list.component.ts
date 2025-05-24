import { CommonModule } from "@angular/common";
import {
  ChangeDetectorRef,
  Component,
  Injector,
  Input,
  ViewChild,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderComponent } from "../job-order.component";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../../../services/wojo.service";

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

  toggleWorkOrder(): void {
    this.showWorkOrder = !this.showWorkOrder;
  }

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private cdr: ChangeDetectorRef
  ) {
    super(inject);
  }

  // handleSelection(jobOrder: any) {
  //   const exists = this.selectedJobOrders.find((jo) => jo.id === jobOrder.id);
  //   if (!exists) {
  //     this.selectedJobOrders.push(jobOrder);
  //   }
  // }

  // deleteJobOrder(index: number) {
  //   const deleted = this.jobOrder.splice(index, 1)[0];
  //   this.selectedJobOrders = this.selectedJobOrders.filter(
  //     (jo) => jo.id !== deleted.id
  //   );
  // }

  ngOnInit(): void {
    const estimateID: number = 59;
    const siteID: number = 4;
    this.orderService
      .getJobOrder(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.jobOrder = data;
          // if (
          //   Array.isArray(data) &&
          //   data.length > 0 &&
          //   this.index <= data.length
          // ) {
          //   this.jobOrderId = data[this.index].JobOrder;
          // }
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

  // onCheckboxChange(event: any, index: number) {
  //   const isChecked = (event.target as HTMLInputElement).checked;
  //   this.childComponent.updateDataFromParent(isChecked);
  // }

  // onJobOrderUpdated(updatedData: any) {
  //   this.jobOrderId = updatedData;
  // }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
