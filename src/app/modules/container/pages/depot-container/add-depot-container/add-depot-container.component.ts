import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-depot-container',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './add-depot-container.component.html',
  styleUrl: './add-depot-container.component.css',
})
export class AddDepotContainerComponent {
  containerList = Array(10).fill({
    containerNo: 'ATTU4939303',
    operator: 'MAERSK INDIA LTD.',
    size: '2000',
    estimationId: '231232331',
    estimationStatus: 'Approved', // or '-'
    wojoStatus: 'Pending', // or '-'
  });
}
