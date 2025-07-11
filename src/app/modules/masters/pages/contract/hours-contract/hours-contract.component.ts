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

@Component({
  selector: "app-hours-contract",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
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
      }
      // {
      //   // validators: this.dateTimeRangeValidator,
      // }
    );
  }

  // dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
  //   const startDate = new Date(control.get("ValidFrom")?.value);
  //   const endDate = new Date(control.get("ValidUntil")?.value);

  //   if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
  //     if (endDate <= startDate) {
  //       return { dateTimeRange: true };
  //     }
  //   }
  //   return null;
  // }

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
      const fileName = file.name.toLowerCase();
      const validExtension = fileName.endsWith(".xlsx");
      const validMimeType =
        file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      if (validExtension && validMimeType) {
        this.selectedFileName = file.name;
        this.fileUploaded = file;
        this.isFileSelected = true;
        this.invalidFileType = false;
        this.hourForm.get("files")?.setValue(file);
      } else {
        this.invalidFileType = true;
        input.value = ""; // Clear the input
        this.selectedFileName = "";
        this.fileUploaded = null;
        this.isFileSelected = false;
        this.hourForm.get("files")?.setValue(null);
      }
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
    downloadFileFromAssets('files/Hours Contract Template.xlsx', 'HoursContractTemplate.xlsx');
  }
}
