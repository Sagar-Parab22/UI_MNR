import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TabsComponent } from '../../../tabs/tabs.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-view-container',
  standalone: true,
  imports: [CommonModule, TabsComponent, NzIconModule],
  templateUrl: './view-container.component.html',
  styleUrl: './view-container.component.css',
})
export class ViewContainerComponent {
  showForm: boolean = true;

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
