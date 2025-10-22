import { CommonModule, Location } from "@angular/common";
import { Component, ElementRef, inject, ViewChild } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { MastersService } from "../../../services/masters.service";
import { NgxSpinnerService } from "ngx-spinner";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { Router } from "@angular/router";
import { dateTimeUtils } from "../../../../../shared/service/dateTimeUtils.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
import { downloadFileFromAssets } from "../../../../../shared/utils/file-download.util";
import { parseExcelFile } from "../../../../../shared/utils/excel-reader.util";
import { LAB_HOURS_HEADER } from "../../../../../shared/constants/excel-headers";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-hours-contract",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StatusMessageComponent],
  templateUrl: "./hours-contract.component.html",
  styleUrl: "./hours-contract.component.css",
})
export class HoursContractComponent {
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;

  selectedFileName: string = "";
  hourForm: FormGroup;
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  dateTimeUtils = inject(dateTimeUtils);
  PartsContractData: any[] = [];
  ContractCodeId: number = 0;
  isLoading: boolean = false;
  error: string | null = null;
  validFrom: string = "";
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  invalidFileType: boolean = false;

  constructor(
    private location: Location,
    private fb: FormBuilder,
    private router: Router
  ) {}

  contractCodeList: any[] = [];

  ngOnInit(): void {
    this.initForm();
    this.getContractCodeList();
    this.validFrom = this.dateTimeUtils.getCurrentDateTimeLocal();
  }

  initForm(): void {
    this.hourForm = this.fb.group(
      {
        ContractCodeId: ["", this.ContractCodeId],
        ContractCode: ["", Validators.required],
        ContractName: [{ value: "", disabled: true }],
        OperatorName: [{ value: "", disabled: true }],
        ValidFrom: ["", Validators.required],
        ValidUntil: ["", Validators.required],
        SiteID: ["4"],
        OperatorId: [""],
        CrtByTokenID: [UserUtil.getUserDetailID()],
        files: [""],
      },
      {
        validators: this.dateTimeRangeValidator,
      }
    );
    this.validFrom = this.dateTimeUtils.getCurrentDateTimeLocal();
  }

  dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = new Date(control.get("ValidFrom")?.value);
    const endDate = new Date(control.get("ValidUntil")?.value);

    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      if (endDate <= startDate) {
        return { dateTimeRange: true };
      }
    }
    return null;
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.location.back();
  }

  getContractCodeList(): void {
    this.masterService.getContractCodeListById().subscribe((response) => {
      this.contractCodeList = response;
    });
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  back(): void {
    this.location.back();
  }

  getContractData(event: Event): void {
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.hourForm.patchValue({
      ContractCodeId: selectedValue,
    });
    this.masterService
      .getContractCodeList(selectedValue)
      .subscribe((response) => {
        this.PartsContractData = response;
        this.hourForm.patchValue({
          ContractName: this.PartsContractData[0].ContractName,
          OperatorName: this.PartsContractData[0].OperatorName,
        });
      });
  }

  cancel(): void {
    this.hourForm.reset();
    this.selectedFileName = "";
    this.isFileSelected = false;
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      parseExcelFile(
        file,
        LAB_HOURS_HEADER,
        (data) => "",
        (errorMsg) => {
          this.statusMessage = errorMsg;
          this.statusType = "error";
          this.selectedFileName = "";
          this.isFileSelected = false;
          this.fileUploaded = null;
          //this.resetFileInput();
        } // or show error UI
      );
      this.selectedFileName = input.files[0].name;
      this.fileUploaded = input.files[0];
      this.isFileSelected = true;
    } else {
      this.invalidFileType = false;
      this.selectedFileName = "";
      this.fileUploaded = null;
      this.isFileSelected = false;
      this.hourForm.get("files")?.setValue(null);
    }
  }

  onSubmit(): void {
    if (this.hourForm.valid) {
      this.isSubmitting = true;
      const formValue = this.hourForm.getRawValue();

      const updatedValue = {
        ...formValue,
        OperatorId: this.PartsContractData[0].OperatorId,
        ContractCode: this.PartsContractData[0].ContractCode,
        ContractName: this.PartsContractData[0].ContractName,
        OperatorName: this.PartsContractData[0].OperatorName,
        files: this.selectedFileName,
      };

      if (!this.fileUploaded) {
        console.error("No file uploaded");
        return;
      }
      this.masterService
        .addHourContract(updatedValue, this.fileUploaded)
        .subscribe({
          next: (response: any) => {
            const message =
              response.description || "Hours Contract Uploaded Successfully.";
            const type = response.type === "ERROR" ? "error" : "success";
            this.sharedService2.setStatusMessage(message, type);
            this.router.navigate(["masters/contract"]);
          },
          error: (error: any) => {
            const message =
              error?.error?.description || "Hours Contract Not Uploaded.";
            this.sharedService2.setStatusMessage(message, "error");
            this.router.navigate(["masters/contract"]);
          },
        });
    } else {
    }
  }

  // Reset form fields
  onReset(): void {
    this.hourForm.reset();
    this.selectedFileName = "";
    this.isFileSelected = false;

    // ✅ Clear file input value from DOM
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = "";
    }
  }

  downloadTemplate(): void {
    // Download Excel template from assets
    downloadFileFromAssets(
      "files/Hours Contract Template.xlsx",
      "HoursContractTemplate.xlsx"
    );
  }
}
