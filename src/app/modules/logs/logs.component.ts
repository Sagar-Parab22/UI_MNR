import { Component } from "@angular/core";
import { RouterModule } from "@angular/router";
import { LogsRoutingModule } from "./logs-routing.module";

@Component({
  selector: "app-logs",
  standalone: true,
  imports: [RouterModule, LogsRoutingModule],
  templateUrl: "./logs.component.html",
  styleUrl: "./logs.component.css",
})
export class LogsComponent {}
