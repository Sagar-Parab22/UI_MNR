import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { SortableTableComponent, TableColumnSort } from "../../../../shared/components/sortable-table/sortable-table.component";
import { LIST_DEPOT_CONTAINERS_COLUMNS } from "../../../container/table-configs/depot-containers.columns";
import { Observable, of } from "rxjs";
import { LIST_REPORT_CONFIGURATION_COLUMNS } from "../../table-configs/report.columns";
import { ReportsService } from "../../services/reports.service";
import { getAuditFields } from "../../../../shared/utils/form.utils";
import { MnrmReport, MnrmReportParameter, MnrmReportQuery, ReportQueryName } from "../../models/report.model";

@Component({
  selector: "app-add-report-configuration",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SortableTableComponent],
  templateUrl: "./add-report-configuration.component.html",
  styleUrl: "./add-report-configuration.component.css",
})
export class AddReportConfigurationComponent {
  isSubmitting: boolean = false;
  reportForm!: FormGroup;
  reportTypes: any[] = [];
  fileTypes: string[] = ["PDF", "XLSX", "DOCX"];
  queryName = "";
  queries: any[] = [];
  columns: TableColumnSort[] = LIST_REPORT_CONFIGURATION_COLUMNS;
  reportConfigData$ = new Observable<any>();
  queryNameList: ReportQueryName[] = [];
  mnrmReportParameters: any[] = [];
  mnrmReportParameters$ = new Observable<any>();
  //mnrmReportQueries: any[] = [];
  paramterBtnText = "+ Add Parameter"
  addReportBtnText = "Add Report"
  operationType = "Add"
  dateTimeNow = new Date().toISOString();
  mnrmReportObject: MnrmReport = {
    ID: 0,
    SiteID: 0,
    Name: '',
    TypeID: 0,
    RdlFilePath: '',
    IsActive: true,
    mnrmReportParameters: [],
    mnrmReportQueries: []
  }
  fieldTypesList: any[] = []
  reportId: number = 0;
  editFlag = false;
  tooltipText = "For Date Range insert FromDate parameter before ToDate"

  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  reportService = inject(ReportsService);
  route = inject(ActivatedRoute);
  userDetails: any;
  userID: number = 0;

  constructor() { 
    this.userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
  }

  ngOnInit(): void {
    debugger
    this.getUrlQueryParam()
    this.initialiseReportConfigForm();
    this.populateFieldType();
    this.populateReportTypes();
    this.userID = this.userDetails.ID;
  }

  getUrlQueryParam() {
    this.route.queryParams.subscribe((params) => {
      const idParam = params['reportId'];
      this.reportId = idParam ? +idParam : 0;

      if (this.reportId > 0) {
        this.editFlag = true;
        //this.addReportBtnText = "Update Report"
        this.getReportConfigurationById(this.reportId);
      }
    });
  }

  getReportConfigurationById(reportId: number) {
    this.reportService.getReportConfigDetails(String(reportId)).subscribe((res: any) => {
    //  console.log('detail res', res);
      if (res && res.mnrmReportQueries && res.mnrmReportParameters) {
        this.mapResponseToForm(res);
      } else {
        console.warn('Invalid response structure', res);
      }
    })
  }
  private mapResponseToForm(res: any): void {
    this.queryNameList = res.mnrmReportQueries.map((item: any) => ({
      ID: item.ID,
      query: item.Name
    }));
    this.mnrmReportParameters = res.mnrmReportParameters;
    this.mnrmReportParameters$ = of(this.mnrmReportParameters);

    this.reportForm.patchValue({
      reportName: res.Name,
      rdlFilePath: res.RdlFilePath,
      emailBody: res.EmailBody,
      reportType: res.TypeID,
    });
  }

  initialiseReportConfigForm() {

    this.reportForm = this.fb.group({
      ID: [0],
      SiteID: [0],
      reportName: [''],
      rdlFilePath: [''],
      emailBody: [''],
      reportType: [''],
      mnrmReportParameters: this.fb.array([]),
      sourceQuery: [''],
      queryName: [''],
      paramID: [0],
      labelName: [''],
      fieldName: [''],
      fieldType: [''],
      isMandatory: [false],
      isActive: [true],
      mnrmReportQueries: this.fb.array([]),

    });
  }

  onCancel() {
    this.router.navigate(["/reports"]);
  }

  onSubmit() {
    this.saveReportConfiguration()
  }

  addQueryName() {
    const queryNameControl = this.reportForm.get('queryName');
    const name = queryNameControl?.value?.trim();

    if (name && !this.queryNameList.some(item => item.query === name)) {
      this.queryNameList.push({ ID: 0, query: name });
      queryNameControl?.reset();
    }
  }

  removeQueryName(index: number) {
   // this.queryNameList.splice(index, 1);
    const queryID = this.queryNameList[index].ID;
    if (queryID > 0) {
      this.reportService.deleteReportQuery(String(queryID)).subscribe((res: any) => {
        if (res) {
          if (String(res.Type).toLowerCase === "Success".toLowerCase) {
            this.queryNameList.splice(index, 1);
          }
        }
      })
    }
  }

  // removeQuery(index: number) {
  //   this.queries.splice(index, 1);
  // }

  removeParameter() {

  }
  addParameter() {

    const newParamObject = {
      ID: this.reportForm.value.paramID,
      Label: this.reportForm.value.labelName,
      ParameterFieldName: this.reportForm.value.fieldName,
      Type: this.reportForm.value.fieldType,
      IsMandatory: this.reportForm.value.isMandatory,
      SourceQuery: this.reportForm.value.sourceQuery,
      IsActive: true,
      ...getAuditFields(
        this.fb,
        this.operationType === "Edit" ? "edit" : "create"
      ).controls,
    };

    if (this.paramterBtnText === "Update Parameter") {
      const index = this.mnrmReportParameters.findIndex(
        param => param.ID === this.reportForm.value.paramID
      );
      if (index !== -1) {

        this.mnrmReportParameters[index] = { ...this.mnrmReportParameters[index], ...newParamObject };
      }
    } else {
      this.mnrmReportParameters = [...this.mnrmReportParameters, newParamObject];
    }
    this.mnrmReportParameters$ = of(this.mnrmReportParameters);

    //console.log('is mandatory mnrmReportParameters', this.mnrmReportParameters);

    this.resetReportParamFields();
  }

  resetReportParamFields() {
    this.reportForm.patchValue({
      labelName: '',
      fieldName: '',
      fieldType: '',
      sourceQuery: '',
      isMandatory: false,
    });
  }

  editRow(paramRow: any) {
    this.paramterBtnText = "Update Parameter"

    this.reportForm.patchValue({
      paramID: paramRow.ID,
      labelName: paramRow.Label,
      fieldName: paramRow.ParameterFieldName,
      fieldType: paramRow.Type,
      sourceQuery: paramRow.SourceQuery,
      isMandatory: paramRow.IsMandatory,
    });
  }
  deleteRow(paramRow: any) {

    this.reportService.deleteReportParameter(paramRow.ID).subscribe((res: any) => {
      if (res) {
        if (String(res.Type).toLowerCase === "Success".toLowerCase) {
          const index = this.mnrmReportParameters.findIndex(r => r.ID === paramRow.ID);
          if (index > -1) {
            this.mnrmReportParameters.splice(index, 1);
            this.mnrmReportParameters = [...this.mnrmReportParameters]; // triggers change detection
            this.mnrmReportParameters$ = of(this.mnrmReportParameters);
          }
        }
      }
    })
  }

  populateParamters() {
    this.reportService.getReportParameters().subscribe((res: any) => {
      if (res) {
        this.mnrmReportParameters = res.data.map((item: any) => item.name)
      }
    })
  }

  populateReportTypes() {
    this.reportService.getReportypes().subscribe((res: any) => {
      if (res) {
        this.reportTypes = res;
      }
    })
  }

  populateFieldType() {
    this.reportService.getFieldTypes().subscribe((res: any) => {
      if (res) {
        this.fieldTypesList = res
      }
    })
  }
  buildupReportData() {

    this.mnrmReportObject.ID = this.editFlag ? this.reportId : 0;
    this.mnrmReportObject.SiteID = 4;
    this.mnrmReportObject.Name = this.reportForm.value.reportName;
    this.mnrmReportObject.TypeID = this.reportForm.value.reportType;
    this.mnrmReportObject.RdlFilePath = this.reportForm.value.rdlFilePath;
    this.mnrmReportObject.IsActive = true;
    this.mnrmReportObject.CrtByTokenID = 0,
      this.mnrmReportObject.CrtDate = this.dateTimeNow,
      this.mnrmReportObject.MdByTokenID = 0,
      this.mnrmReportObject.MdDate = this.dateTimeNow
  }

  buildMnrmReportQueriesObject() {

    for (let index = 0; index < this.queryNameList.length; index++) {
      const queryObject: MnrmReportQuery = {
        ID: this.queryNameList[index].ID,
        ReportID: this.editFlag ? this.reportId : 0,
        Name: this.queryNameList[index].query,
        IsActive: true,
        CrtByTokenID: 0,
        CrtDate: this.dateTimeNow,
        MdByTokenID: 0,
        MdDate: this.dateTimeNow,
      }
      this.mnrmReportObject.mnrmReportQueries.push(queryObject);
    }
  }

  buildMnrmReportParametersObject() {

    for (let index = 0; index < this.mnrmReportParameters.length; index++) {
      const paramObject: MnrmReportParameter = {
        ID: this.mnrmReportParameters[index].ID,
        ReportID: this.editFlag ? this.reportId : 0,
        Label: this.mnrmReportParameters[index].Label,
        ParameterFieldName: this.mnrmReportParameters[index].ParameterFieldName,
        Type: this.mnrmReportParameters[index].Type,
        IsMandatory: this.mnrmReportParameters[index].IsMandatory,
        SourceQuery: this.mnrmReportParameters[index].SourceQuery,
        IsActive: this.mnrmReportParameters[index].IsActive,
        CrtByTokenID: 0,
        CrtDate: this.dateTimeNow,
        MdByTokenID: 0,
        MdDate: this.dateTimeNow,
      }
      this.mnrmReportObject.mnrmReportParameters.push(paramObject);
    }
  }

  saveReportConfiguration() {
    this.buildupReportData();
    this.buildMnrmReportQueriesObject();
    this.buildMnrmReportParametersObject();
    //console.log('this.mnrmReportObject', this.mnrmReportObject);
    // const reportConfigData = this.reportForm.value;

    this.reportService.saveReportParameters(this.mnrmReportObject, this.userID).subscribe((res: any) => {
      if (res) {
        this.reportConfigData$ = of(res.data)
        setTimeout(() => {
          this.router.navigate(["/reports/report-configuration"]);
        }, 1000);
      }
    })
  }
}
