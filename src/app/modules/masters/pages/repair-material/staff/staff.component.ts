import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent {
  isPanelOpen = true;

  togglePanel(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }
}
