import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-view-container-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-container-list.component.html',
  styleUrl: './view-container-list.component.css'
})
export class ViewContainerListComponent {
  containerList = [
    {
      containerNo: 'ATTU4939303',
      operator: 'MAERSK INDIA LTD.',
      isoSizeType: '2000',
      estimationId: '231232331',
      estimationStatus: 'Approved',
      conditionCode: 'DAMAGE',
      qualityCode: 'DAMAGE',
      wojoStatus: 'Pending'
    },
    {
      containerNo: 'ATTU4939303',
      operator: 'MAERSK INDIA LTD.',
      isoSizeType: '2000',
      estimationId: '231232331',
      estimationStatus: '-',
      conditionCode: 'DAMAGE',
      qualityCode: 'DAMAGE',
      wojoStatus: '-'
    }
    // ...more rows
  ];
}
