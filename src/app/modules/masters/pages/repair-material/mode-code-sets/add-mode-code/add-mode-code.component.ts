import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-add-mode-code',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-mode-code.component.html',
  styleUrl: './add-mode-code.component.css'
})
export class AddModeCodeComponent {
  isPanelOpen = true;

  togglePanel(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }
}
