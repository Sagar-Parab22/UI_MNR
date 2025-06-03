import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil, finalize } from "rxjs/operators";
import { CommonModule } from "@angular/common";
import { EmailApproveService } from "../service/email-approve.service";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "app-email-approve",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./email-approve.component.html",
  styleUrl: "./email-approve.component.css",
})
export class EmailApproveComponent implements OnInit, OnDestroy {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();

  emailForm: FormGroup;
  repairSetItemDetailsData: any[] = [];
  estimateId: string | null = null;
  isLoading = false;
  errorMessage = '';
  totalCharges = 0;

  constructor(private emailApproveService: EmailApproveService) {
    this.initForm();
  }

  private initForm(): void {
    this.emailForm = this.fb.group({
      to: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.estimateId = params['estimateId'];
        if (this.estimateId) {
          this.getRepairSetItemDetails();
        }
      });
  }

  getRepairSetItemDetails(): void {
    if (!this.estimateId) return;

    this.isLoading = true;
    this.errorMessage = '';

    const headersObj = {
      EstimateId: this.estimateId,
      SiteId: '4'
    };

    this.emailApproveService.getRepairSetItemDetails(headersObj)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.isLoading = false)
      )
      .subscribe({
        next: (data) => {
          this.repairSetItemDetailsData = data;
          this.calculateTotalCharges();
        },
        error: (error) => {
          this.errorMessage = 'Failed to load repair details. Please try again.';
          console.error('Error loading repair details:', error);
        }
      });
  }

  private calculateTotalCharges(): void {
    this.totalCharges = this.repairSetItemDetailsData.reduce(
      (sum, item) => sum + (item.TotalCharges || 0), 
      0
    );
  }

  onSubmit(): void {
    if (!this.emailForm.valid || !this.estimateId) return;
  
    this.isLoading = true;
    this.errorMessage = '';
  
    const jsonData = JSON.stringify(this.repairSetItemDetailsData);

  
    const headersObj = {
      EstimationId: this.estimateId.toString(),
      SiteID: '4',
      emailto: this.emailForm.get('to')?.value,
      emailsubject: this.emailForm.get('subject')?.value
    };
  
    this.emailApproveService.sendEmailApproval(jsonData, headersObj)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.isLoading = false)
      )
      .subscribe({
        next: () => {
          this.router.navigate(['/container/view'], {
            queryParams: { estimateId: this.estimateId }
          });
        },
        error: (error) => {
          this.errorMessage = 'Failed to send email. Please try again.';
          console.error('Error sending email:', error);
        }
      });
  }
  

  onCancel(): void {
    this.router.navigate(['/container/view'], {
      queryParams: { estimateId: this.estimateId }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

 
