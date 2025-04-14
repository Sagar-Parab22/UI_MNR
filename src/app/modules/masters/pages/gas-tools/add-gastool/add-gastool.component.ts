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
  selectedDateTime: string = ''; // Variable to store the selected datetime

  // Method to handle the change event when the datetime is modified
  onChange(event: any): void {
    console.log('Selected DateTime:', this.selectedDateTime);
    // You can also perform any other logic you need when the datetime is changed.
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
