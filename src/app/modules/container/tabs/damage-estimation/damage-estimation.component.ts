import { Component } from '@angular/core';
import { DamageReportingComponent } from "./damage-reporting/damage-reporting.component";

@Component({
  selector: 'app-damage-estimation',
  standalone: true,
  imports: [DamageReportingComponent],
  templateUrl: './damage-estimation.component.html',
  styleUrl: './damage-estimation.component.css'
})
export class DamageEstimationComponent {

}
