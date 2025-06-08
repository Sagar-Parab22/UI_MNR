import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
  ChangeDetectorRef,
} from "@angular/core";
import { Router, ActivatedRoute } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil, finalize } from "rxjs/operators";
import { CommonModule } from "@angular/common";
import { EmailApproveService } from "../service/email-approve.service";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-email-approve",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./email-approve.component.html",
  styleUrl: "./email-approve.component.css",
})
export class EmailApproveComponent implements OnInit, OnDestroy, AfterViewInit {
  @ViewChild("emailContent") emailContentRef!: ElementRef;
  emailForm: FormGroup;
  repairSetItemDetailsData: any[] = [];
  estimateId: string | null = null;
  isLoading = false;
  errorMessage = "";
  totalCharges = 0;
  htmlCaptured = false;
  htmlString: string = "";
  emailBodyBytes!: Uint8Array;
  renderedHtml: string = "";

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private fb = inject(FormBuilder);
  private cdRef = inject(ChangeDetectorRef);
  private destroy$ = new Subject<void>();
  private sharedService2 = inject(SharedDataService2);


  constructor(private emailApproveService: EmailApproveService) {
    this.initForm();
  }

  ngAfterViewInit(): void {
    if (this.emailContentRef && !this.htmlCaptured) {
      this.htmlCaptured = true; // set guard
      this.cdRef.detectChanges(); // ensure DOM is stable

      // const rawHtml = this.emailContentRef.nativeElement.innerHTML;
      // const cleanedHtml = rawHtml.replace(/_ngcontent-\w+="[^"]*"/g, '');

      // const html = `<div>${cleanedHtml}</div>`;
      // this.emailBodyBytes = new TextEncoder().encode(html);
      //this.sendEmail(byteArray);
      this.captureAndSendHtml();
    }
  }

  captureAndSendHtml(): void {
    const rawHtml = this.emailContentRef.nativeElement.innerHTML;

    // Optional: clean Angular _ngcontent artifacts
    const cleanedHtml = rawHtml.replace(/_ngcontent-\w+="[^"]*"/g, "");

    const finalHtml = `<div>${cleanedHtml}</div>`;
    this.renderedHtml = finalHtml
      .replace(/\s*_ngcontent-[a-zA-Z0-9-]+=""/g, "") // ✅ handles _ngcontent-ng-cxxxx=""
      .replace(/\s*ng-reflect-[a-zA-Z0-9-]+="[^"]*"/g, "")
      .replace(/<!--bindings={[\s\S]*?}-->/g, "")
      .replace(/\s*class="[^"]*"/g, "")
      .replace(/\s+/g, " ")
      .trim();

    //console.log('Captured HTML:', this.renderedHtml);

    //this.sendHtmlEmail(finalHtml); // optional: trigger send now
  }

  private initForm(): void {
    this.emailForm = this.fb.group({
      to: ["", [Validators.required, Validators.email]],
      subject: ["", Validators.required],
    });
  }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.estimateId = params["estimateId"];
        if (this.estimateId) {
          this.getRepairSetItemDetails();
        }
      });
  }

  getRepairSetItemDetails(): void {
    if (!this.estimateId) return;

    this.isLoading = true;
    this.errorMessage = "";

    const headersObj = {
      EstimateId: this.estimateId,
      SiteId: "4",
    };

    // this.captureAndSendHtml();

    this.emailApproveService
      .getRepairSetItemDetails(headersObj)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => (this.isLoading = false))
      )
      .subscribe({
        next: (data) => {
          this.repairSetItemDetailsData = data;
          this.calculateTotalCharges();
        },
        error: (error) => {
          this.errorMessage =
            "Failed to load repair details. Please try again.";
          // console.error("Error loading repair details:", error);
        },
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
    this.errorMessage = "";

    this.captureAndSendHtml(); // ensure HTML is captured before sending

    // const jsonData = JSON.stringify(this.repairSetItemDetailsData);

    const headersObj = {
      EstimationId: this.estimateId.toString(),
      SiteID: "4",
      emailto: this.emailForm.get("to")?.value,
      emailsubject: this.emailForm.get("subject")?.value,
    };

    this.emailApproveService
      .sendEmailApproval(this.renderedHtml, headersObj)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => (this.isLoading = false))
      )
      .subscribe({
        next: (response) => {
          const message =
            response.description || "Email Sent Successfully.";
          const type = response.type === "ERROR" ? "error" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.router.navigate(["/container"], {
            queryParams: { estimateId: this.estimateId },
          });
        },
        error: (error) => {
          const message = error?.error?.description || "Email Sending Failed.";
          this.sharedService2.setStatusMessage(message, "error");
          this.router.navigate(["/container"], {
            queryParams: { estimateId: this.estimateId },
          });
        },
      });
  }

  onCancel(): void {
    this.router.navigate(["/container"], {
      // queryParams: { estimateId: this.estimateId }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
