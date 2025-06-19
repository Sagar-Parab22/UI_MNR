import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReportListComponent } from './report-list/report-list.component';

@Component({
  selector: 'app-report-queue',
  standalone: true,
  imports: [CommonModule,ReportListComponent],
  templateUrl: './report-queue.component.html',
  styleUrl: './report-queue.component.css'
})
export class ReportQueueComponent {

}
