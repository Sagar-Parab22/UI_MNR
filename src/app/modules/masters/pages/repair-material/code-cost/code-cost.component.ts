import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-code-cost',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './code-cost.component.html',
  styleUrl: './code-cost.component.css'
})
export class CodeCostComponent {
  isPanelOpen = true;

  togglePanel(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }
}
