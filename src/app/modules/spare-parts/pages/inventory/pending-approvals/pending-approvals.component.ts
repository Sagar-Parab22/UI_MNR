import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-pending-approvals',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './pending-approvals.component.html',
  styleUrl: './pending-approvals.component.css',
})
export class PendingApprovalsComponent {
  files = [
    {
      poNumber: '4234',
      grNumber: '34',
      fileName: 'SparePartStockList (1).xlsx',
      remark: 'sdfsdfsdfsd',
      status: 'Pending',
      approver: '',
    },
    // Add more rows as needed...
  ];
}
