import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ReportQueueComponent } from './report-queue/report-queue.component';
import { ReportConfigurationComponent } from './report-configuration/report-configuration.component';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule,ReportQueueComponent,ReportConfigurationComponent],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css'
})
export class ReportsComponent {
  tabs = [
    { label: 'Report Queue' },
    { label: 'Report Configuration' },
  ];

  activeTab = 0;
}