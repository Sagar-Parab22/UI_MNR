import { Component } from '@angular/core';
import { WorkOrderComponent } from './work-order/work-order.component';
import { JobOrderComponent } from './job-order/job-order.component';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { JobOrderListComponent } from './job-order/job-order-list/job-order-list.component';
import { JobOrderReassignComponent } from './job-order/job-order-reassign/job-order-reassign.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-wojo-orders',
  standalone: true,
  imports: [
    WorkOrderComponent,
    JobOrderComponent,
    FormsModule,
    CommonModule,
    JobOrderListComponent,
    JobOrderReassignComponent,
    NzIconModule,
  ],
  templateUrl: './wojo-orders.component.html',
  styleUrl: './wojo-orders.component.css',
})
export class WojoOrdersComponent {
  selectedOrderType: string = 'work';
  updateJobOrderFlag: boolean = false;
  reAssignFlag: boolean = false;

  updateJobOrderFlagChange(event: boolean) {
    this.updateJobOrderFlag = event;
  }

  constructor() {
    console.log('selectedOrderType', this.selectedOrderType);
  }

  updateJobOrder() {
    this.updateJobOrderFlagChange(true);
  }

  showReAssign() {
    this.reAssignFlag = true;
  }
}
