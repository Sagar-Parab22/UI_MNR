import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-pending-approvals',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pending-approvals.component.html',
  styleUrl: './pending-approvals.component.css'
})
export class PendingApprovalsComponent {
  files = [
    {
      poNumber: '4234',
      grNumber: '34',
      fileName: 'SparePartStockList (1).xlsx',
      remark: 'sdfsdfsdfsd',
      status: 'Pending',
      approver: ''
    },
    // Add more rows as needed...
  ];
  
}
