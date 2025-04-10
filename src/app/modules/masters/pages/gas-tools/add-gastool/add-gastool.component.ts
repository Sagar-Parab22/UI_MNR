import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-gastool',
  standalone: true,
  imports: [CommonModule, NzButtonModule, FormsModule, NzIconModule],
  templateUrl: './add-gastool.component.html',
  styleUrl: './add-gastool.component.css',
})
export class AddGastoolComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
