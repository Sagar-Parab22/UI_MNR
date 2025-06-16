import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { Router } from "@angular/router";

@Component({
  selector: "app-add-report-configuration",
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: "./add-report-configuration.component.html",
  styleUrl: "./add-report-configuration.component.css",
})
export class AddReportConfigurationComponent {
  isSubmitting: boolean = false;
  reportForm!: FormGroup;
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  reportTypes: string[] = ["Sales", "Inventory", "Finance"];
  fileTypes: string[] = ["PDF", "XLSX", "DOCX"];
  queryName = "";
  queries: any[] = [];

  newParam = {
    label: "",
    fieldName: "",
    fieldType: "",
    isMandatory: false,
  };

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

  addQuery() {
    if (!this.queryName.trim()) return;
    this.queries.push({ name: this.queryName, parameters: [] });
    this.queryName = "";
  }

  removeQuery(index: number) {
    this.queries.splice(index, 1);
  }

  addParameter(queryIndex: number) {
    const param = { ...this.newParam };
    if (!param.label || !param.fieldName || !param.fieldType) return;
    this.queries[queryIndex].parameters.push(param);
    this.newParam = {
      label: "",
      fieldName: "",
      fieldType: "",
      isMandatory: false,
    };
  }
}
