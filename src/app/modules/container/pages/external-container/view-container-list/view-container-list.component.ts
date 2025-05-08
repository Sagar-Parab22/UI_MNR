import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-container-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './view-container-list.component.html',
  styleUrl: './view-container-list.component.css',
})
export class ViewContainerListComponent {

  router=inject(Router);

  containerList = [
    {
      containerNo: 'ATTU4939303',
      operator: 'MAERSK INDIA LTD.',
      isoSizeType: '2000',
      estimationId: '231232331',
      estimationStatus: 'Approved',
      conditionCode: 'DAMAGE',
      qualityCode: 'DAMAGE',
      wojoStatus: 'Pending',
    },
    {
      containerNo: 'ATTU4939303',
      operator: 'MAERSK INDIA LTD.',
      isoSizeType: '2000',
      estimationId: '231232331',
      estimationStatus: '-',
      conditionCode: 'DAMAGE',
      qualityCode: 'DAMAGE',
      wojoStatus: '-',
    },
    // ...more rows
  ];

  addNewContainer() {
    this.router.navigate(['/container/add']);
  }

  handleLinkClick(row: any): void {
    debugger
    this.router.navigate(['container/view/:id'], {
      queryParams: { id: row.ID }
    });
  }
}
