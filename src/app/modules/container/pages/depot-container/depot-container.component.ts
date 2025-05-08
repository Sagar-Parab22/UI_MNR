import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-depot-container',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './depot-container.component.html',
  styleUrl: './depot-container.component.css',
})
export class DepotContainerComponent {
  containerList = Array(10).fill({
    containerNo: 'ATTU4939303',
    operator: 'MAERSK INDIA LTD.',
    size: '2000',
    estimationId: '231232331',
    estimationStatus: 'Approved', // or '-'
    wojoStatus: 'Pending', // or '-'
  });

    constructor(private router: Router) { }
  
  addNewContainer() {
    this.router.navigate(['container/depot/add']);
  }
}
