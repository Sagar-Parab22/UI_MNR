import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormControl,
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
import { ReportsService } from "../../services/reports.service";
import { ReportParameter } from "../../models/report.model";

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
  reportService = inject(ReportsService);
  reportTypes: any[] = [];
  fileTypes: any[] = [];
  parameterList: ReportParameter[] = [];

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      reportName: ["", Validators.required],
      reportType: ["", Validators.required],
      fileType: ["", Validators.required],
    });

    this.populateReportFileTypeList();
    this.populateReportConfigList();
  }

  getDropdownOptions(items: any) {
    
  }

  populateReportFileTypeList() {
    this.reportService.getReportFileTypeList().subscribe((res: any) => {
      if (res.length > 0) {
        console.log('res-fileType', res)
        //this.pagedRows = res;
        this.fileTypes = res;
      }
    })
  }

  populateReportConfigList() {
    this.reportService.getReportConfigList().subscribe((res: any) => {
      if (res.length > 0) {
        console.log('res-ConfigList', res)
        //this.pagedRows = res;
        this.reportTypes = res;
      }
    })
  }
  onReportNameSelect($event: any) {
    console.log('$event', $event)
    this.fetchReportParameterDetails($event.target.value);
  }

  fetchReportParameterDetails(reportID: string) {
    this.reportService.getReportParamList(reportID).subscribe((res: any) => {
      if (res.length > 0) {
        console.log('res-param', res)
        this.parameterList = res;
        this.buildDynamicControls(res);
      }
    })
  }

  buildDynamicControls(parameters: ReportParameter[]): void {
    parameters.forEach(param => {
      const isRequired = param.IsMandatory;
      const control = isRequired
        ? new FormControl('', Validators.required)
        : new FormControl('');
  
      this.reportForm.addControl(param.ParameterFieldName, control);
    });

    console.log('this.reportForm', this.reportForm.value)
  }

  onCancel() {
    this.router.navigate(["/reports"]);
  }

  onSubmit() {}
}
