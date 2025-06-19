import { Component } from '@angular/core';
import { ReportConfigurationListComponent } from './report-configuration-list/report-configuration-list.component';

@Component({
  selector: 'app-report-configuration',
  standalone: true,
  imports: [ReportConfigurationListComponent],
  templateUrl: './report-configuration.component.html',
  styleUrl: './report-configuration.component.css'
})
export class ReportConfigurationComponent {

}
