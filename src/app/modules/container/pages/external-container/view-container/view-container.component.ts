import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TabsComponent } from "../../../tabs/tabs.component";

@Component({
  selector: 'app-view-container',
  standalone: true,
  imports: [CommonModule, TabsComponent],
  templateUrl: './view-container.component.html',
  styleUrl: './view-container.component.css'
})
export class ViewContainerComponent {
 
}
