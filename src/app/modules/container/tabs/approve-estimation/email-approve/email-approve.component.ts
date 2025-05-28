import { Component, inject, Inject, OnDestroy, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { EmailApproveService } from "../services/email-approve.service";
import { DamageReportingService } from "../../damage-estimation/damage-reporting/service/damage-reporting.service";
import { SharedService } from "../../damage-estimation/damage-reporting/service/Estimation-DataShare.service";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-email-approve",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./email-approve.component.html",
  styleUrl: "./email-approve.component.css",
})
export class EmailApproveComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private destroy$ = new Subject<void>();
  repairSetItemDetailsData: any[] = [];
  estimateId: any;

  constructor(
    private emailApproveService: EmailApproveService,
  ) {}

  ngOnInit(): void {
    debugger;
    this.route.queryParams.subscribe((params) => {
      this.estimateId = params['estimateId'];
    });
   
    this.getRepairSetItemDetails();
  }

  getRepairSetItemDetails() {
    const headersObj: { [key: string]: string } = {};
    headersObj["EstimateId"] = String(this.estimateId || '');
    headersObj["SiteId"] = '4';
    this.emailApproveService.getRepairSetItemDetails(headersObj)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.repairSetItemDetailsData = data;
        }
      });
  }

  

  onCancel() {
    this.router.navigate(["/container/view"],{queryParams: {estimateId: this.estimateId}});
  }




  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
 
}

 
