import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-pending-estimation',
  standalone: true,
  imports: [CommonModule, PaginationComponent, NzIconModule],
  templateUrl: './pending-estimation.component.html',
  styleUrl: './pending-estimation.component.css',
})
export class PendingEstimationComponent {
  estimationList = [
    {
      estimationId: '64574848943',
      estimationType: 'Box',
      containerNumber: '4534553453',
      operator: 'MSK',
      reEstimated: 'Yes',
      createdOn: '14 Feb 2025 13:09',
      createdBy: 'John Doe',
      lastUpdatedOn: '15 Feb 2025 13:09',
      lastUpdatedBy: 'John Doe',
    },
    {
      estimationId: '64574848943',
      estimationType: 'Box',
      containerNumber: '4534553453',
      operator: 'MSK',
      reEstimated: 'Yes',
      createdOn: '14 Feb 2025 13:09',
      createdBy: 'John Doe',
      lastUpdatedOn: '15 Feb 2025 13:09',
      lastUpdatedBy: 'John Doe',
    },
    {
      estimationId: '64574848943',
      estimationType: 'Box',
      containerNumber: '4534553453',
      operator: 'MSK',
      reEstimated: 'Yes',
      createdOn: '14 Feb 2025 13:09',
      createdBy: 'John Doe',
      lastUpdatedOn: '15 Feb 2025 13:09',
      lastUpdatedBy: 'John Doe',
    },
    // Add more rows as needed
  ];
}
