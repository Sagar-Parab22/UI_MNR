import { CommonModule } from "@angular/common";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Component, OnInit, OnDestroy } from "@angular/core";
import { BaseApiService } from "../../shared/service/base-api.service";
import { API_URLS } from "../../shared/constants/constants";
import { ActivatedRoute } from "@angular/router";
import { takeUntil, catchError, throwError, Subject } from "rxjs";
import { LoggerService } from "../../shared/service/logger.service";
import { environment } from "../../../environment/environment";

interface UserDetailsResponse {
  SessionInfo?: {
    Token: string;
  };
  Sites?: Array<{
    SiteID: number;
  }>;
}

@Component({
  selector: "app-dashboard",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./dashboard.component.html",
  styleUrl: "./dashboard.component.css",
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  doNotRepair: any[] = [];
  pendingForApproval: any[] = [];
  pendingJobOrderCount: any[] = [];
  completedJobOrderCount: any[] = [];
  UniqueKey: string = "";

  constructor(
    private BaseApiService: BaseApiService,
    private route: ActivatedRoute,
    private http: HttpClient,
    private logger: LoggerService
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.UniqueKey = params["Key"];
      history.replaceState(null, "", window.location.pathname);
      console.log(this.UniqueKey);
    });

    this.getUserDetails();
    this.fetchDoNotRepair();
    this.fetchPendingForApproval();
    this.fetchPendingForJobOrder();
    this.fetchCompletedJobOrder();
  }

  getUserDetails(): void {
    if (!this.UniqueKey) {
      console.error("No UniqueKey provided");
      return;
    }
    const params = new HttpParams().set("Key", this.UniqueKey);
    this.http
      .get<UserDetailsResponse>(`${environment.userDetailApi}/GetUserDetails`, {
        params,
      })
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          if (!response) {
            this.logger.error("Empty response received");
            return;
          }

          if (response.SessionInfo?.Token) {
            sessionStorage.setItem("token", response.SessionInfo.Token);
            console.log(
              "Token stored in sessionStorage:",
              response.SessionInfo.Token
            );
          }

          const sites = response.Sites;
          if (sites && sites.length > 0) {
            const siteId = sites[0].SiteID.toString();
            sessionStorage.setItem("siteId", siteId);
            this.logger.info("Site ID stored successfully");
            this.loadSiteId();
          } else {
            this.logger.error("No sites found in response");
          }
        },
      });
  }

  private loadSiteId(): void {
    const siteId = sessionStorage.getItem("siteId");
    if (siteId) {
      // Handle site ID loading logic
    }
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

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
