import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AddReportComponent } from './report-queue/add-report/add-report.component';
import { ReportListComponent } from './report-queue/report-list/report-list.component';
import { ReportsComponent } from './reports.component';
import { AddReportConfigurationComponent } from './report-configuration/add-report-configuration/add-report-configuration.component';

const routes: Routes = [
  { path: "", redirectTo: "reports", pathMatch: "full"},
  { path: "reports", component: ReportsComponent },
  { path: "add", component: AddReportComponent },
  { path: "addConfig", component: AddReportConfigurationComponent },
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class ReportsRoutingModule { }
