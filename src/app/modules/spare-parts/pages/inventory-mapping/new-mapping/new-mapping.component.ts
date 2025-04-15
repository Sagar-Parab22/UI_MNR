import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-new-mapping',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './new-mapping.component.html',
  styleUrl: './new-mapping.component.css',
})
export class NewMappingComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
