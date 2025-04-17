import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OldEstimationComponent } from './old-estimation/old-estimation.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-approve-estimation',
  standalone: true,
  imports: [CommonModule, OldEstimationComponent, NzIconModule],
  templateUrl: './approve-estimation.component.html',
  styleUrl: './approve-estimation.component.css',
})
export class ApproveEstimationComponent {
  showOldEstimations = false;

  toggleOldEstimations() {
    this.showOldEstimations = !this.showOldEstimations;
  }
}
