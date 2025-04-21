import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-job-order-reassign',
  standalone: true,
  imports: [FormsModule, CommonModule, NzIconModule],
  templateUrl: './job-order-reassign.component.html',
  styleUrl: './job-order-reassign.component.css',
})
export class JobOrderReassignComponent {
  @Input()
  showReassignPanel: boolean = false; // Input property to control panel visibility

  jobOrders = [
    {
      jobId: 'ESXRDAM250300005 - JO001',
      updatedOn: '13 Dec 2024',
      updatedBy: 'User ID',
      status: 'Pending',
      foreman: 'RSC2/Harsh',
      selected: true,
    },
    {
      jobId: 'ESXRDAM250300005 - JO001',
      updatedOn: '13 Dec 2024',
      updatedBy: 'User ID',
      status: 'Pending',
      foreman: 'RSC2/Harsh',
      selected: true,
    },
    {
      jobId: 'ESXRDAM250300005 - JO001',
      updatedOn: '13 Dec 2024',
      updatedBy: 'User ID',
      status: 'Pending',
      foreman: 'RSC2/Harsh',
      selected: false,
    },
  ];

  foremen = ['RSC2/Harsh', 'RSC3/Meena', 'RSC1/John'];
  selectedForeman = '';
  reassignRemarks = '';

  hideReassignPanel() {
    this.jobOrders.forEach((jo) => (jo.selected = false));
  }

  reassignJobOrders() {
    this.jobOrders.forEach((jo) => {
      if (jo.selected) {
        jo.foreman = this.selectedForeman;
      }
    });
    this.selectedForeman = '';
    this.reassignRemarks = '';
    this.hideReassignPanel();
  }
}
