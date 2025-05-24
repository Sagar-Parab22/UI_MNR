import { Component, Injector } from "@angular/core";
import { WorkOrderComponent } from "./work-order/work-order.component";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { JobOrderListComponent } from "./job-order/job-order-list/job-order-list.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderService } from "./services/shared_data.service";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";

@Component({
  selector: "app-wojo-orders",
  standalone: true,
  imports: [
    WorkOrderComponent,
    FormsModule,
    CommonModule,
    JobOrderListComponent,
    NzIconModule,
  ],
  templateUrl: "./wojo-orders.component.html",
  styleUrl: "./wojo-orders.component.css",
})
export class WojoOrdersComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  selectedOrderType: string = "work";
  updateJobOrderFlag: boolean = false;
  reAssignFlag: boolean = false;
  jobOrderData: any;

  updateJobOrderFlagChange(event: boolean) {
    this.updateJobOrderFlag = event;
  }

  constructor(private sharedData: JobOrderService, public inject: Injector) {
    super(inject);
  }

  updateJobOrder() {
    this.updateJobOrderFlagChange(true);
    debugger;
    this.sharedData.data$.subscribe(
      (value) => {
        this.jobOrderData = value;
        console.log("Received shared data:", value);
      },
      (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "updateJobOrder"
        );
      }
    );
  }

  showReAssign() {
    this.reAssignFlag = true;
  }
}
