import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { AuditsComponent } from "./pages/audits/audits.component";
import { AuditLogComponent } from "./pages/audits/audit-log/audit-log.component";
import { CommonModule } from "@angular/common";
import { ErrorLogComponent } from "./pages/audits/error-log/error-log.component";

const routes: Routes = [
  { path: "", redirectTo: "audits", pathMatch: "full" },
  { path: "audits", component: AuditsComponent },
  { path: "auditlog", component: AuditLogComponent },
  { path: "errorlog", component: ErrorLogComponent },
];

@NgModule({
  imports: [CommonModule, RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LogsRoutingModule {}
