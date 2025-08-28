import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from "@angular/core";

@Component({
  selector: "app-status-message",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./status-message.component.html",
  styleUrl: "./status-message.component.css",
})
export class StatusMessageComponent {
  @Input() message: string | null = null;
  @Input() type: "success" | "error" = "success";
  @Input() color: "success" | "error" = "success";
  @Output() messageCleared = new EventEmitter<void>();

  private timeoutId: any;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["message"] && this.message) {
      clearTimeout(this.timeoutId); // Clear previous timeout if any

      this.timeoutId = setTimeout(() => {
        this.clearMessage();
      }, 3000); // 3 seconds
    }
  }

  clearMessage() {
    this.message = null;
    this.messageCleared.emit();
  }
}
