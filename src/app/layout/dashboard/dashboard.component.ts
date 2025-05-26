import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Component } from "@angular/core";
import { BaseApiService } from "../../shared/service/base-api.service";
import { API_URLS } from "../../shared/constants/constants";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.css",
})
export class DashboardComponent {
  doNotRepair: any[] = [];
  pendingForApproval: any[] = [];
  pendingJobOrderCount: any[] = [];
  completedJobOrderCount: any[] = [];
  UniqueKey = "";

  constructor(
    private BaseApiService: BaseApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.UniqueKey = params["Key"];
      history.replaceState(null, "", window.location.pathname);
      console.log(this.UniqueKey);
    });

    this.fetchDoNotRepair();
    this.fetchPendingForApproval();
    this.fetchPendingForJobOrder();
    this.fetchCompletedJobOrder();
  }

  fetchDoNotRepair(): void {
    this.BaseApiService.get<any[]>(
      API_URLS.DASHBOARD.GetEstimateForDoNotRepair
    ).subscribe({
      next: (data) => {
        this.doNotRepair = data;
      },
      error: (error) => {
        console.error("Failed to fetch estimations:", error);
      },
    });
  }

  fetchPendingForApproval(): void {
    this.BaseApiService.get<any[]>(
      API_URLS.DASHBOARD.GetEstimateForPendingForApproval
    ).subscribe({
      next: (data) => {
        this.pendingForApproval = data;
      },
      error: (error) => {
        console.error("Failed to fetch estimations:", error);
      },
    });
  }

  fetchPendingForJobOrder(): void {
    this.BaseApiService.get<any[]>(
      API_URLS.DASHBOARD.GetEstimateForPendingJobOrder
    ).subscribe({
      next: (data) => {
        this.pendingJobOrderCount = data;
      },
      error: (error) => {
        console.error("Failed to fetch estimations:", error);
      },
    });
  }

  fetchCompletedJobOrder(): void {
    this.BaseApiService.get<any[]>(
      API_URLS.DASHBOARD.GetEstimateForCompletedJobOrder
    ).subscribe({
      next: (data) => {
        this.completedJobOrderCount = data;
      },
      error: (error) => {
        console.error("Failed to fetch estimations:", error);
      },
    });
  }

  repairStatus = [
    { label: "Completed", count: 0, color: "text-blue-600" },
    { label: "Pending", count: 0, color: "text-red-600" },
    { label: "In Progress", count: 0, color: "text-red-600" },
  ];

  spareParts = {
    pending: 0,
    link: "/spare-parts-catalogue",
  };
}
