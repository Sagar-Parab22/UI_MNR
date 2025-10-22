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
import { finalize } from "rxjs/operators";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { Router } from "@angular/router";
import { dateTimeUtils } from "../../../../../shared/service/dateTimeUtils.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
import { downloadFileFromAssets } from "../../../../../shared/utils/file-download.util";
import { parseExcelFile } from "../../../../../shared/utils/excel-reader.util";
import { PART_HEADER } from "../../../../../shared/constants/excel-headers";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";

interface ContractCode {
  contractCode: string;
  contractName: string;
}

interface PartsContract {
  ContractCode: string;
  ContractName: string;
  OperatorId: string;
  ValidFrom: string;
  ValidUntil: string;
  ContractCodeId: string;
  SiteID: string;
  CrtByTokenID: number;
  files?: File;
}

@Component({
  selector: "app-parts-contract",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, StatusMessageComponent],
  templateUrl: "./parts-contract.component.html",
  styleUrl: "./parts-contract.component.css",
})
export class PartsContractComponent {
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;

  partForm: FormGroup;
  selectedFileName: string = "";
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  isSubmitting: boolean = false;
  errorMessage: string | null = null;
  contractCodeList: any[] = [];
  operatorCodeList: any[] = [];
  PartsContractData: any[] = [];
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  dateTimeUtils = inject(dateTimeUtils);
  ContractCodeId: number = 0;
  validFrom: string = "";
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  invalidFileType: boolean = false;

  private readonly masterService = inject(MastersService);
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.initForm();
    this.getContractCodeList();
  }

  private initForm(): void {
    this.partForm = this.fb.group(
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

  goBack(event: Event): void {
    event.preventDefault();
    this.location.back();
  }

  back(): void {
    this.location.back();
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      parseExcelFile(
        file,
        PART_HEADER,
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
      this.partForm.patchValue({ files: file.name });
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
        this.partForm.patchValue({ files: file.name });
      } else {
        this.invalidFileType = true;
        input.value = ""; // Clear the input
        this.selectedFileName = "";
        this.fileUploaded = null;
        this.isFileSelected = false;
        this.partForm.patchValue({ files: "" });
      }
    } else {
      this.invalidFileType = false;
      this.selectedFileName = "";
      this.fileUploaded = null;
      this.isFileSelected = false;
      this.partForm.patchValue({ files: "" });
      this.resetFileInput();
    }
  }

  private resetFileInput(): void {
    this.selectedFileName = "";
    this.isFileSelected = false;
    this.fileUploaded = null;
    this.partForm.patchValue({ files: "" });
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = "";
    }
  }

  getContractCodeList(): void {
    this.masterService.getContractCodeListById().subscribe((response) => {
      this.contractCodeList = response;
    });
  }

  getContractData(event: Event): void {
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.partForm.patchValue({
      ContractCodeId: selectedValue,
    });
    this.masterService
      .getContractCodeList(selectedValue)
      .subscribe((response) => {
        this.PartsContractData = response;
        this.partForm.patchValue({
          ContractName: this.PartsContractData[0].ContractName,
          OperatorName: this.PartsContractData[0].OperatorName,
        });
      });
  }

  onSubmit(): void {
    if (this.partForm.valid) {
      this.isSubmitting = true;
      const formValue = this.partForm.getRawValue();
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
        .addPartsContract(updatedValue, this.fileUploaded)
        .subscribe({
          next: (response: any) => {
            const message =
              response.description || "Parts Contract Uploaded Successfully.";
            const type = response.type === "ERROR" ? "error" : "success";
            this.sharedService2.setStatusMessage(message, type);
            this.router.navigate(["masters/contract"]);
          },
          error: (error: any) => {
            const message =
              error?.error?.description || "Parts Contract Not Uploaded.";
            this.sharedService2.setStatusMessage(message, "error");
            this.router.navigate(["masters/contract"]);
          },
        });
    } else {
    }
  }

  onReset(): void {
    this.partForm.reset({
      OperatorId: "1",
      ContractCodeId: "1",
      SiteID: "4",
      CrtByTokenID: UserUtil.getUserDetailID(),
    });
    this.resetFileInput();
    this.errorMessage = null;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  downloadTemplate(): void {
    downloadFileFromAssets(
      "files/Part Contract Template.xlsx",
      "PartContractTemplate.xlsx"
    );
  }
}
