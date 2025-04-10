import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ModeCodeItemComponent } from "./mode-code-item/mode-code-item.component";

@Component({
  selector: 'app-mode-code-list',
  standalone: true,
  imports: [CommonModule, ModeCodeItemComponent],
  templateUrl: './mode-code-list.component.html',
  styleUrl: './mode-code-list.component.css'
})
export class ModeCodeListComponent {

  rows = Array.from({ length: 5 }).map(() => ({
    expanded: false,
  }));

  togglePanel(index: number): void {
    this.rows[index].expanded = !this.rows[index].expanded;
  }
}
