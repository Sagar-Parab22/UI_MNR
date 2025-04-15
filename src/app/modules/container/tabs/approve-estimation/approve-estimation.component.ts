import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { OldEstimationComponent } from "./old-estimation/old-estimation.component";

@Component({
  selector: 'app-approve-estimation',
  standalone: true,
  imports: [CommonModule, OldEstimationComponent],
  templateUrl: './approve-estimation.component.html',
  styleUrl: './approve-estimation.component.css'
})
export class ApproveEstimationComponent {
  showOldEstimations = false;

  toggleOldEstimations() {
    this.showOldEstimations = !this.showOldEstimations;
  }
}
