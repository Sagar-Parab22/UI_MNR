import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  estimations = [
    {
      label: 'Pending for Approval',
      count: 0,
      color: 'text-[#D41C00]',
    },
    {
      label: 'Rejected (Do Not Repair)',
      count: 0,
      color: 'text-btn-add-bg ',
    },
  ];

  repairStatus = [
    { label: 'Completed', count: 0, color: 'text-blue-600' },
    { label: 'Pending', count: 0, color: 'text-red-600' },
    { label: 'In Progress', count: 0, color: 'text-red-600' },
  ];

  spareParts = {
    pending: 0,
    link: '/spare-parts-catalogue',
  };
}
