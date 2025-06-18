import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { AuditLogComponent } from "./audit-log/audit-log.component";
import { ErrorLogComponent } from "./error-log/error-log.component";
import { UserNavigationComponent } from "./user-navigation/user-navigation.component";

@Component({
  selector: "app-audits",
  standalone: true,
  imports: [
    CommonModule,
    AuditLogComponent,
    ErrorLogComponent,
    UserNavigationComponent,
  ],
  templateUrl: "./audits.component.html",
  styleUrl: "./audits.component.css",
})
export class AuditsComponent {
  activeTab = 0;

  tabs = [
    { label: "Audit Log" },
    { label: "Error Log" },
    { label: "User Navigation Log" },
  ];
}
