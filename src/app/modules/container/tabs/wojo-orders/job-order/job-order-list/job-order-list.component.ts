import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { JobOrderReassignComponent } from "../job-order-reassign/job-order-reassign.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { JobOrderComponent } from "../job-order.component";

@Component({
  selector: "app-job-order-list",
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    JobOrderReassignComponent,
    NzIconModule,
    JobOrderComponent,
  ],
  templateUrl: "./job-order-list.component.html",
  styleUrl: "./job-order-list.component.css",
})
export class JobOrderListComponent {
  @Input()
  showReassignPanel: boolean = false;
  showWorkOrder = false;

  toggleWorkOrder(): void {
    this.showWorkOrder = !this.showWorkOrder;
  }

  jobOrders = [
    {
      id: "ESXRDAM250300005 - JO001",
      updatedOn: "13 Dec 2024",
      updatedBy: "User ID",
      createdBy: "RSC2/Harsh",
      selected: true,
      show: true,
    },
    {
      id: "ESXRDAM250300005 - JO001",
      updatedOn: "13 Dec 2024",
      updatedBy: "User ID",
      createdBy: "RSC2/Harsh",
      selected: true,
      show: false,
    },
    {
      id: "ESXRDAM250300005 - JO001",
      updatedOn: "13 Dec 2024",
      updatedBy: "User ID",
      createdBy: "RSC2/Harsh",
      selected: false,
      show: false,
    },
  ];
}
