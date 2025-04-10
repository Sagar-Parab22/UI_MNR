import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AddModeCodeComponent } from "./add-mode-code/add-mode-code.component";

@Component({
  selector: 'app-mode-code-sets',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mode-code-sets.component.html',
  styleUrl: './mode-code-sets.component.css'
})
export class ModeCodeSetsComponent {
  isPanelOpen = true;

  togglePanel(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }
}
