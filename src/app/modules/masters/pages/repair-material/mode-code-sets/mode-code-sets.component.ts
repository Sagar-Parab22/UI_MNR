import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AddModeCodeComponent } from './add-mode-code/add-mode-code.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-mode-code-sets',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './mode-code-sets.component.html',
  styleUrl: './mode-code-sets.component.css',
})
export class ModeCodeSetsComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
