import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { EstimateCreationService } from '../../../services/estimate_creation.service';

@Component({
  selector: 'app-old-estimation',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './old-estimation.component.html',
  styleUrl: './old-estimation.component.css',
})
export class OldEstimationComponent {
  oldEstimations = [
    {
      estimationId: '475324545 647 .02',
      createdOn: '13 Dec 2024',
      createdBy: 'User ID',
      lastEditedOn: '13 Dec 2024',
      lastEditedBy: 'User ID',
      estType: 'Box',
      eirNo: '34234',
      currency: 'EUR',
      materialChargesOperator: 0.0,
      labourChargesOperator: 0.0,
      totalChargesOperator: 0.0,
      materialCharges3rdParty: 0.0,
      labourCharges3rdParty: 0.0,
    },
  ];


  // Optional: close panel logic
  isVisible = true;

  ngOnInit(): void {
  }

  closePanel(): void {
    this.isVisible = false;
  }


}
