import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-status-message',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './status-message.component.html',
  styleUrl: './status-message.component.css'
})
export class StatusMessageComponent {
  @Input() message: string | null = null;
  @Input() type: 'success' | 'error' = 'success';

  clearMessage() {
    this.message = null;
  }
}
