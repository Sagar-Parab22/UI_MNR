import { CommonModule, Location } from "@angular/common";
import { Component, ElementRef, inject, input, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../services/masters.service";
import { finalize } from "rxjs/operators";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { Router } from "@angular/router";
import { dateTimeUtils } from "../../../../../shared/service/dateTimeUtils.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
import { downloadFileFromAssets } from "../../../../../shared/utils/file-download.util";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { parseExcelFile } from "../../../../../shared/utils/excel-reader.util";
import { REPAIR_HEADER } from "../../../../../shared/constants/excel-headers";

interface RepairContract {
  ContractCode: string;
  ContractName: string;
  OperatorId: number;
  ValidFrom: string;
  ValidUntil: string;
  SiteID: string;
  CrtByTokenID: number;
  file?: File;
}

@Component({
  selector: "app-repair-contract",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./repair-contract.component.html",
  styleUrl: "./repair-contract.component.css",
})
export class RepairContractComponent {
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;

  form: FormGroup;
  selectedFileName: string = "";
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  isSubmitting: boolean = false;
  errorMessage: string | null = null;
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  dateTimeUtils = inject(dateTimeUtils);
  validFrom: string = "";
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  invalidFileType: boolean = false;

  operatorCodeList: any[] = [];

  private readonly masterService = inject(MastersService);
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.initForm();
    this.getOperatorCodeList();
  }

  private initForm(): void {
    this.form = this.fb.group(
      {
        ContractCode: ["", [Validators.required, Validators.minLength(3)]],
        ContractName: ["", [Validators.required, Validators.minLength(3)]],
        OperatorId: ["", Validators.required],
        ValidFrom: ["", Validators.required],
        ValidUntil: ["", Validators.required],
        SiteID: ["4"],
        CrtByTokenID: [UserUtil.getUserDetailID()],
      }
      // {
      //   validators: this.dateTimeRangeValidator,
      // }
    );
    this.validFrom = this.dateTimeUtils.getCurrentDateTimeLocal();
  }

  private dateTimeRangeValidator(
    control: AbstractControl
  ): ValidationErrors | null {
    const startDate = control.get("ValidFrom")?.value;
    const endDate = control.get("ValidUntil")?.value;

    if (!startDate || !endDate) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end <= start) {
      return { dateTimeRange: true };
    }
    return null;
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  checkCode(event: any): void {
    const code = event.target.value?.trim();
    if (!code) return;

    this.masterService.getRepairList().subscribe({
      next: (response: any) => {
        const location = response.find(
          (loc: any) => loc.Code.toLowerCase() === code.toLowerCase()
        );
        if (location) {
          this.form.get("ContractCode")?.setErrors({ duplicate: true });
          this.errorMessage = "This code already exists";
        } else {
          this.form.get("ContractCode")?.setErrors(null);
          this.errorMessage = null;
        }
      },
      error: (err) => {
        console.error("Error checking code:", err);
        this.errorMessage = "Error checking code availability";
      },
    });
  }

  // Handle file input change event
  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      parseExcelFile(
        file,
        REPAIR_HEADER,
        (data) => "",
        (errorMsg) => {
          this.statusMessage = errorMsg;
          this.statusType = "error";
          this.resetFileInput();
        } // or show error UI
      );

      this.selectedFileName = file.name;
      this.isFileSelected = true;
      this.fileUploaded = file;
      this.form.patchValue({ file: file.name });
      const fileName = file.name.toLowerCase();
      const validExtension = fileName.endsWith(".xlsx");
      const validMimeType =
        file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      if (validExtension && validMimeType) {
        this.selectedFileName = file.name;
        this.isFileSelected = true;
        this.fileUploaded = file;
        this.invalidFileType = false;
        this.form.patchValue({ file: file.name });
      } else {
        this.invalidFileType = true;
        input.value = ""; // Clear the input
        this.selectedFileName = "";
        this.fileUploaded = null;
        this.isFileSelected = false;
        this.form.patchValue({ file: "" });
      }
    } else {
      this.invalidFileType = false;
      this.selectedFileName = "";
      this.fileUploaded = null;
      this.isFileSelected = false;
      this.form.patchValue({ file: "" });
      this.resetFileInput();
    }
  }

  getOperatorCodeList(): void {
    this.masterService.getOperatorCodeList().subscribe((response) => {
      this.operatorCodeList = response;
    });
  }

  private resetFileInput(): void {
    this.selectedFileName = "";
    this.isFileSelected = false;
    this.fileUploaded = null;
    this.form.patchValue({ file: "" });
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = "";
    }
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.location.back();
  }

  back(): void {
    this.location.back();
  }

  onSubmit(): void {
    if (this.form.valid && this.fileUploaded) {
      this.isSubmitting = true;
      this.errorMessage = null;

      this.masterService
        .addRepairContract(this.form.value, this.fileUploaded)
        .pipe(finalize(() => (this.isSubmitting = false)))
        .subscribe({
          next: (response: any) => {
            const message =
              response.description || "Repair Contract Uploaded Successfully.";
            const type = response.type === "ERROR" ? "error" : "success";
            this.sharedService2.setStatusMessage(message, type);
            this.router.navigate(["masters/contract"]);
          },
          error: (error: any) => {
            const message =
              error?.error?.description || "Repair Contract Not Uploaded.";
            this.sharedService2.setStatusMessage(message, "error");
            this.router.navigate(["masters/contract"]);
          },
        });
    } else {
      this.markFormGroupTouched(this.form);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  onReset(): void {
    this.form.reset({
      SiteID: "4",
      CrtByTokenID: UserUtil.getUserDetailID(),
    });
  }

  downloadTemplate(): void {
    // Download Excel template from assets
    downloadFileFromAssets(
      "files/Repair Contract Template.xlsx",
      "RepairContractTemplate.xlsx"
    );
  }
}
