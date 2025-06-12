import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReportListComponent } from './report-list/report-list.component';
import { AddReportComponent } from './add-report/add-report.component';

const routes: Routes = [
  { path: "", redirectTo: "reports", pathMatch: "full"},
  { path: "reports", component: ReportListComponent },
  { path: "add", component: AddReportComponent },
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class ReportsRoutingModule { }
