import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-job-order',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './job-order.component.html',
  styleUrl: './job-order.component.css',
})
export class JobOrderComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
