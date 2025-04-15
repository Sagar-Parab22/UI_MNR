import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-mode-code',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './add-mode-code.component.html',
  styleUrl: './add-mode-code.component.css',
})
export class AddModeCodeComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
