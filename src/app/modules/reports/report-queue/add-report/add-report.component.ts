import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { DumpReportComponent } from "../../mnr-reports/dump-report/dump-report.component";
import { EstimateAgeingComponent } from "../../mnr-reports/estimate-ageing/estimate-ageing.component";
import { RepairSummaryComponent } from "../../mnr-reports/repair-summary/repair-summary.component";
import { SparePartUsageComponent } from "../../mnr-reports/spare-part-usage/spare-part-usage.component";

@Component({
  selector: "app-add-report",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    DumpReportComponent,
    EstimateAgeingComponent,
    RepairSummaryComponent,
    SparePartUsageComponent,
  ],
  templateUrl: "./add-report.component.html",
  styleUrl: "./add-report.component.css",
})
export class AddReportComponent {
  isSubmitting: boolean = false;
  reportForm!: FormGroup;
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  reportTypes: string[] = [
    "Dump Report",
    "Spare Part usage",
    "Estimate Ageing",
    "Repair Summary",
  ];
  fileTypes: string[] = ["PDF", "XLSX", "DOCX"];

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      reportName: ["", Validators.required],
      reportType: ["", Validators.required],
      fileType: ["", Validators.required],
    });
  }
  onCancel() {
    this.router.navigate(["/reports"]);
  }

  onSubmit() {}
}
