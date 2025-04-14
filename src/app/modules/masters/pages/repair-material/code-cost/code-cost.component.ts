import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-code-cost',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './code-cost.component.html',
  styleUrl: './code-cost.component.css',
})
export class CodeCostComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
