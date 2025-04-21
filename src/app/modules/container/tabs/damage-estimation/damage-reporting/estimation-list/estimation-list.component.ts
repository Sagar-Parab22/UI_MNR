import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-estimation-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './estimation-list.component.html',
  styleUrl: './estimation-list.component.css',
})
export class EstimationListComponent {
  estimationList = [
    {
      modeCode: '03-5121',
      modeDescription: `Door Panel - Replace –\n1954x943x2.0 mm (For 8'6" containers)`,
      locationCode: 'LT5N',
      compCode: 'Roof bow holder',
      damageType: 'BU – Bulged',
      repairType: 'AC - Air clean',
      length: '0.00',
      width: '0.00',
      height: '0.00',
    },
  ];
  removeItem(item: any) {
    this.estimationList = this.estimationList.filter((est) => est !== item);
  }
}
