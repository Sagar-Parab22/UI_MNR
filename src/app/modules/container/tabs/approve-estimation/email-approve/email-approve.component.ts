import { Component, inject, Inject } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-email-approve",
  standalone: true,
  imports: [],
  templateUrl: "./email-approve.component.html",
  styleUrl: "./email-approve.component.css",
})
export class EmailApproveComponent {
  private route = inject(Router);

  onCancel() {
    this.route.navigate(["/container/view"]);
  }
}
