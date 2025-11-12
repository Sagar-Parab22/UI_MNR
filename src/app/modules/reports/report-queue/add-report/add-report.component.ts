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
import { ActivatedRoute, Router } from "@angular/router";
import { DumpReportComponent } from "../../mnr-reports/dump-report/dump-report.component";
import { EstimateAgeingComponent } from "../../mnr-reports/estimate-ageing/estimate-ageing.component";
import { RepairSummaryComponent } from "../../mnr-reports/repair-summary/repair-summary.component";
import { SparePartUsageComponent } from "../../mnr-reports/spare-part-usage/spare-part-usage.component";
import { ReportsService } from "../../services/reports.service";
import {
  ReportParameter,
  ReportQueueParameter,
} from "../../models/report.model";
import { convertToIsoWithOffset } from "../../../../shared/utils/convertToDate";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { UserUtil } from "../../../../shared/utils/userDetails.utils";

@Component({
  selector: "app-add-report",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    StatusMessageComponent,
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
  dropdownDataMap: { [key: string]: { Id: any; Name: string }[] } = {};
  dateTimeNow = new Date().toISOString();
  queueObject = {
    ID: 0,
    ReportID: 0,
    Name: "",
    IsActive: false,
    CrtDate: "",
    CrtByTokenID: 0,
    ReportFiletypeID: 0,
    mnrtReportQueueParams: [],
  };
  reportId: number = 0;
  editFlag = false;
  addReportBtnText = "Create Report";
  route = inject(ActivatedRoute);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  sharedService2 = inject(SharedDataService2);

  ngOnInit(): void {
    this.reportForm = this.fb.group({
      reportName: ["", Validators.required],
      reportType: ["", Validators.required],
      fileType: ["", Validators.required],
      mnrtReportQueueParams: this.fb.array([]),
    });

    this.populateReportFileTypeList();
    this.populateReportConfigList();
    this.getUrlQueryParam();

    let editId = this.route.snapshot.queryParamMap.get("reportId");
    if (editId) {
      this.editFlag = true;
    }
  }

  getUrlQueryParam() {
    this.route.queryParams.subscribe((params) => {
      const idParam = params["reportId"];
      this.reportId = idParam ? +idParam : 0;

      if (this.reportId > 0) {
        this.editFlag = true;
        this.addReportBtnText = "Update Report";
        this.getReportCreationById(this.reportId);
      }
    });
  }

  getReportCreationById(reportId: number) {
    this.reportService
      .getReportCreation(String(reportId))
      .subscribe((res: any) => {
        //  console.log('detail res', res);
        if (res && res.mnrtReportQueueParams) {
          this.mapResponseToForm(res);
        } else {
          console.warn("Invalid response structure", res);
        }
      });
  }

  private mapResponseToForm(res: any): void {
    this.reportForm.patchValue({
      reportName: res.Name,
      reportType: res.ReportID,
      fileType: res.ReportFileTypeID,
      mnrtReportQueueParams: res.mnrtReportQueueParams,
    });
    this.fetchReportParameterDetails(res.ReportID);

    // Disable form controls when in edit mode
    if (this.editFlag) {
      this.reportForm.disable();
    }
  }

  onDropdownChange(parameter: any, event: any) {
    this.createQueueObject(parameter, event.target.value);
    // console.log('parameter', parameter)
    //console.log('parameter.ParameterFieldName', this.dropdownDataMap[parameter.ParameterFieldName])
  }

  onDateTimeChange(param: any, event: any) {
    this.createQueueObject(param, convertToIsoWithOffset(event.target.value));
  }

  createQueueObject(param: any, eventValue: any) {
    const queueObject: ReportQueueParameter = {
      ID: 0,
      ParameterID: param.ID,
      Type: param.Type,
      Value: eventValue,
      IsActive: param.IsActive,
      QueueID: 0,
      CrtDate: this.dateTimeNow,
    };
    const existingIndex = this.reportForm.value.mnrtReportQueueParams.findIndex(
      (obj: ReportQueueParameter) => obj.ParameterID === queueObject.ParameterID
    );
    // Remove the existing object if found
    if (existingIndex !== -1) {
      this.reportForm.value.mnrtReportQueueParams.splice(existingIndex, 1);
    }
    this.reportForm.value.mnrtReportQueueParams.push(queueObject);
  }

  fetchDropdownOptionsForParameters(params: any[]): void {
    params
      .filter((p) => p.Type === "DropDown")
      .forEach((param) => {
        this.reportService.getDropdownOptionsById(String(param.ID)).subscribe({
          next: (options) => {
            this.dropdownDataMap[param.ParameterFieldName] = options;
          },
          error: (err) => {
            console.error(`Error fetching options for ${param.Label}`, err);
          },
        });
      });
  }

  // getDropdownOptions(items: any): { ID: any; Name: string }[] {

  //   console.log('items', items)

  //   return this.dropdownDataMap[items.ParameterFieldName] || [];
  // }

  // fetchReportQueryDataList(paramID:string) {
  //   this.reportService.getReportQueryDataList(paramID).subscribe((res: any) => {
  //     if (res.length > 0) {
  //       console.log('res-QueryDataList', res)
  //       //this.pagedRows = res;
  //       //this.reportTypes = res;
  //       this.getDropdownOptions(res);
  //     }
  //   })
  // }

  populateReportFileTypeList() {
    this.reportService.getReportFileTypeList().subscribe((res: any) => {
      if (res.length > 0) {
        // console.log('res-fileType', res)
        //this.pagedRows = res;
        this.fileTypes = res;
      }
    });
  }

  populateReportConfigList() {
    this.reportService.getReportConfigList().subscribe((res: any) => {
      if (res.length > 0) {
        // console.log('res-ConfigList', res)
        //this.pagedRows = res;
        this.reportTypes = res;
      }
    });
  }
  onReportNameSelect($event: any) {
    // console.log('$event', $event.target.value)
    this.fetchReportParameterDetails($event.target.value);

    //this.fetchReportQueryDataList();
  }

  fetchReportParameterDetails(reportID: string) {
    this.reportService.getReportParamList(reportID).subscribe((res: any) => {
      if (res.length > 0) {
        console.log("res-param", res);
        this.parameterList = res;
        this.buildDynamicControls(res);
        //this.fetchReportQueryDataList();
        this.fetchDropdownOptionsForParameters(res);
      }
    });
  }

  buildDynamicControls(parameters: ReportParameter[]): void {
    parameters.forEach((param) => {
      if (this.reportForm.contains(param.ParameterFieldName)) {
        this.reportForm.removeControl(param.ParameterFieldName);
      }
    });

    parameters.forEach((param) => {
      const control = param.IsMandatory
        ? new FormControl("", Validators.required)
        : new FormControl("");

      this.reportForm.addControl(param.ParameterFieldName, control);
    });

    // Disable form controls when in edit mode
    if (this.editFlag) {
      this.reportForm.disable();
    }

    //console.log('this.reportForm', this.reportForm.value)
  }

  onCancel() {
    this.router.navigate(["/reports"]);
  }

  buildQueueObject() {
    this.queueObject.ID = 0;
    this.queueObject.ReportID = this.reportForm.value.reportType;
    this.queueObject.Name = this.reportForm.value.reportName;
    this.queueObject.IsActive = true;
    this.queueObject.CrtDate = this.dateTimeNow;
    this.queueObject.CrtByTokenID = Number(UserUtil.getUserDetailID());
    this.queueObject.ReportFiletypeID = this.reportForm.value.fileType;
    this.queueObject.mnrtReportQueueParams =
      this.reportForm.value.mnrtReportQueueParams;
  }

  onSubmit() {
    this.buildQueueObject();
    this.reportService
      .saveReportCreation(
        this.queueObject,
        this.queueObject.CrtByTokenID.toString()
      )
      .subscribe((res: any) => {
        if (res) {
          console.log("queue-res", res);
          this.router.navigate(["/reports"]);
          setTimeout(() => {
            this.statusMessage = res.description;
            this.statusType = res.type === "ERROR" ? "error" : "success";
            this.sharedService2.setStatusMessage(
              res.description,
              this.statusType
            );
          }, 1000);
        }
      });

    console.log("this.queueObject", this.queueObject);
  }
}
