import { Component } from '@angular/core';
import { ViewContainerListComponent } from "./pages/external-container/view-container-list/view-container-list.component";
import { TabsComponent } from "./tabs/tabs.component";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-container',
  standalone: true,
  imports: [ViewContainerListComponent,RouterModule],
  templateUrl: './container.component.html',
  styleUrl: './container.component.css'
})
export class ContainerComponent {

}
