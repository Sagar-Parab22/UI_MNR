import { Component } from '@angular/core';
import { WorkOrderComponent } from "./work-order/work-order.component";
import { JobOrderComponent } from "./job-order/job-order.component";

@Component({
  selector: 'app-wojo-orders',
  standalone: true,
  imports: [WorkOrderComponent, JobOrderComponent],
  templateUrl: './wojo-orders.component.html',
  styleUrl: './wojo-orders.component.css'
})
export class WojoOrdersComponent {

}
