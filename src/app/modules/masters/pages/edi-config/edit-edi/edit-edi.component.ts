import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, OnDestroy } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormArray,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { EdiResponse } from "../../../models/edi/edi.interface";
import { MastersService } from "../../../services/masters.service";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { finalize, takeUntil } from "rxjs/operators";
import { pipe, Subject } from "rxjs";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-edit-edi",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule, RouterLink],
  templateUrl: "./edit-edi.component.html",
  styleUrl: "./edit-edi.component.css",
})
export class EditEdiComponent implements OnInit, OnDestroy {
  operatorForm: FormGroup;
  isEditing = false;
  isSubmitting = false;
  operatorOptions: any[] = [];
  frequencyOptions: any[] = [];
  private destroy$ = new Subject<void>();
  emailRecipients: string[] = [];
  ediID: string;
  operationType: string;
  ediData: any;
  comId: any;
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  communicationVisibility = {
    ftpPath: false,
    sftpKeyPath: false,
    sftpHost: false,
    toAddress: true,
  };

  rows: EdiResponse[] = [];

  private masterService = inject(MastersService);
  private router = inject(Router);
  private sharedService = inject(SharedDataService);
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  constructor() {
    this.initializeForm();
  }

  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.route.queryParams.subscribe((params) => {
      this.ediID = params["id"];
      if (Number(this.ediID) > 0) {
        this.operationType = "Edit";

        this.masterService.getedi(this.ediID).subscribe(
          (data: any) => {
            this.ediData = data;
            this.comId = this.ediData.CommunicationID;
            this.operatorForm.patchValue(data);
            if (this.comId) {
              this.onCommunicationTypeChange(this.comId);
            }
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      } else {
        this.operationType = "Add";
      }
    });

    this.getEdi();
    this.getCommunicationType();
    this.getLoadFrequency();
  }

  get emailRecipientsFormArray(): FormArray {
    return this.operatorForm.get("emailRecipientsArray") as FormArray;
  }

  private initializeForm(): void {
    this.operatorForm = this.fb.group({
      OperatorName: ["", [Validators.required, Validators.minLength(2)]],
      OperatorType: ["", Validators.required],
      EmptyType: ["", Validators.required],
      EDIType: ["", Validators.required],
      EDITypeID: [1, Validators.required],
      GeoCode: ["", Validators.required],
      CommunicationID: ["", Validators.required],
      ToAddress: ["", [Validators.email]],
      emailRecipientsArray: this.fb.array([]),
      Frequency: ["", Validators.required],
      FTPPath: [""],
      SFTPKeyPath: [""],
      SFTPHostKey: [""],
      IsActive: [true, Validators.required],
      SiteID: [4],
      OperatorID: [101],
      SiteTranslation: [""],
      FrequencyDesc: [""],
      FrequencyCode: [""],
      OperatorPool: [""],
      A1: [""],
      A2: [""],
      A3: [""],
      A4: [""],
      A5: [""],
      B1: [""],
      C1: [""],
      D1: [""],
      D2: [""],
      E1: [""],
      E2: [""],
      UNZ: [true],
      UNT: [true],
      UNB: [true],
      ECI: [true],
      EQF: [true],
      DAM: [true],
      COS: [true],
      CTO: [true],
      TMA: [true],
      G2NAD: [true],
      G1NAD: [true],
      ACA: [true],
      LBR: [true],
      RFF: [true],
      RFF1: [true],
      Z1: [""],
      CUI: [false],
      Z2: [""],
      UNH: [true],
      DTM: [true],
      EDILogID: [0],
      Email: [""],
      SiteCode: [""],
      Operator: [""],
      IsActiveNX: [true],
    });
  }

  onCommunicationTypeChange(event: Event | string): void {
    // if (event === undefined || event === null) {
    //   // console.warn('onCommunicationTypeChange called with undefined/null value');
    //   return;
    // }
    const selectedValue =
      typeof event === "string"
        ? event
        : (event.target as HTMLSelectElement).value;
    this.comId = selectedValue;

    this.communicationVisibility = {
      ftpPath: false,
      sftpKeyPath: false,
      sftpHost: false,
      toAddress: false,
    };

    switch (selectedValue) {
      case "1740": // FTP
        this.communicationVisibility.ftpPath = true;
        break;
      case "1741": // EMAIL
        this.communicationVisibility.toAddress = true;
        break;
      case "1742": // ALL
        this.communicationVisibility = {
          ftpPath: true,
          sftpKeyPath: true,
          sftpHost: true,
          toAddress: true,
        };
        break;
      case "1744": // SFTP
        this.communicationVisibility.ftpPath = true;
        this.communicationVisibility.sftpKeyPath = true;
        this.communicationVisibility.sftpHost = true;
        break;
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  enableEdit() {
    this.isEditing = true;
  }

  getCommunicationType(): void {
    this.masterService.getCommunicationType().subscribe({
      next: (response: any) => {
        this.operatorOptions = response;
      },
    });
  }

  getLoadFrequency(): void {
    this.masterService.getLoadFrequency().subscribe({
      next: (response: any) => {
        this.frequencyOptions = response;
      },
    });
  }

  getEdi(): void {
    this.masterService.getedi(this.ediID).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.rows = response;
        } else if (response) {
          this.rows = [response];
        } else {
          this.rows = [];
        }

        const firstRow = this.rows[0];
        if (firstRow) {
          while (this.emailRecipientsFormArray.length) {
            this.emailRecipientsFormArray.removeAt(0);
          }
          this.operatorForm.patchValue({
            OperatorType: firstRow.OperatorType || "",
            OperatorPool: firstRow.OperatorPool || "",
            OperatorName: firstRow.OperatorName || "",
            EmptyType: firstRow.EmptyType || "",
            EDIType: firstRow.EDIType || "",
            EDITypeID: firstRow.EDITypeID || "",
            GeoCode: firstRow.GeoCode || "",
            CommunicationID: firstRow.CommunicationID || "",
            Frequency: firstRow.Frequency || "",
            IsActive: firstRow.IsActive,
            FTPPath: firstRow.FTPPath || "",
            SFTPKeyPath: firstRow.SFTPKeyPath || "",
            SFTPHostKey: firstRow.SFTPHostKey || "",
            ToAddress: "",
          });

          if (firstRow.ToAddress) {
            const emailsFromApi = String(firstRow.ToAddress)
              .split(/[\s,]+/)
              .map((email: string) => email.trim())
              .filter((email: string) => email.length > 0);

            emailsFromApi.forEach((email: string) => {
              this.addEmailToFormArray(email);
            });
          }
        }
      },
      error: (error) => {
        console.error("Error fetching Edi data:", error);
      },
    });
  }

  private addEmailToFormArray(email: string): void {
    this.emailRecipientsFormArray.push(this.fb.control(email));
    this.emailRecipients = this.emailRecipientsFormArray.value;
  }

  // Updated addEmail():
  addEmail(): void {
    const input = this.operatorForm.get("ToAddress")?.value;
    if (!input) {
      return;
    }

    // Split input by comma or whitespace, filter empty strings
    const emails: string[] = input
      .split(/[\s,]+/)
      .map((email: string) => email.trim())
      .filter((email: string) => email.length > 0);

    const toAddressControl = this.operatorForm.get("ToAddress");
    let allValid = true;

    // Simple regex for client-side validation check
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    emails.forEach((email) => {
      if (emailRegex.test(email) && !this.emailRecipients.includes(email)) {
        this.addEmailToFormArray(email);
      } else if (!emailRegex.test(email)) {
        allValid = false;
      }
    });

    if (allValid) {
      toAddressControl?.reset();
      toAddressControl?.setErrors(null);
    } else {
      toAddressControl?.markAsDirty();
    }
  }

  removeEmail(index: number): void {
    this.emailRecipientsFormArray.removeAt(index);
    this.emailRecipients = this.emailRecipientsFormArray.value;
  }

  onEmailKeyDown(event: KeyboardEvent): void {
    if (event.key === "Enter") {
      event.preventDefault();
      this.addEmail();
    }
  }

  onCancel(): void {
    this.router.navigate(["masters/edi-configuration"]);
  }

  onReset(): void {
    this.operatorForm.reset();
    while (this.emailRecipientsFormArray.length) {
      this.emailRecipientsFormArray.removeAt(0);
    }
    this.emailRecipients = [];
  }

  onSubmit(): void {
    this.isSubmitting = true;
    const currentToAddress = this.operatorForm.get("ToAddress")?.value?.trim();
    if (currentToAddress && this.operatorForm.get("ToAddress")?.valid) {
      this.emailRecipients.push(currentToAddress);
    }
    const isActiveFormValue = this.operatorForm.get("IsActive")?.value;
    let isActiveBoolean: boolean;

    // Convert the form value to a strict boolean primitive:
    // If the value is the string "true" or the boolean true, it's true. Otherwise, it's false.
    if (isActiveFormValue === true || isActiveFormValue === "true") {
      isActiveBoolean = true;
    } else {
      isActiveBoolean = false;
    }
    const formData = {
      ID: 1,
      SiteID: 4,
      OperatorID: this.ediID || "",
      Frequency: this.operatorForm.get("Frequency")?.value || "",
      FTPPath: this.operatorForm.get("FTPPath")?.value || "",
      SiteTranslation: this.operatorForm.get("OperatorName")?.value || "",
      ToAddress: this.emailRecipients.join(","), // Convert array to comma-separated string
      CommunicationID:
        parseInt(this.operatorForm.get("CommunicationID")?.value) || 0,
      EDITypeID: (() => {
        const formValue = this.operatorForm.get("EDITypeID")?.value;
        const dataValue = this.ediData?.EDITypeID;
        const finalValue = formValue || dataValue || 1;
        return finalValue;
      })(),
      CrtByTokenID: UserUtil.getUserDetailID(),
      CrtDate: new Date().toISOString(),
      MdByTokenID: null,
      MdDate: null,
      IsActiveNX: true,
      FrequencyDesc: this.operatorForm.get("Frequency")?.value || "",
      EDIType: this.operatorForm.get("EDIType")?.value || "",
      SiteCodeTranslation: "SCT001",
      OperatorName: this.operatorForm.get("OperatorName")?.value || "",
      OperatorType: this.operatorForm.get("OperatorType")?.value || "",
      OperatorPool: this.operatorForm.get("OperatorPool")?.value || "",
      SFTPKeyPath: this.operatorForm.get("SFTPKeyPath")?.value || "",
      SFTPHostKey: this.operatorForm.get("SFTPHostKey")?.value || "",
      FrequencyCode: this.operatorForm.get("Frequency")?.value || "",
      UNB: "",
      A1: "",
      A2: "",
      A3: "",
      A4: "",
      A5: "",
      UNH: "",
      DTM: "",
      B1: "",
      RFF: "",
      C1: "",
      ACA: "",
      LBR: "",
      G1NAD: "",
      D1: "",
      D2: "",
      G2NAD: "",
      E1: "",
      E2: "",
      ECI: "",
      EQF: "",
      DAM: "",
      COS: "",
      CTO: "",
      TMA: "",
      UNT: "",
      BUNZ: false,
      BUNT: false,
      BUNB: false,
      BECI: false,
      BEQF: false,
      BDAM: false,
      BCOS: false,
      BCTO: false,
      BTMA: false,
      BG2NAD: false,
      BG1NAD: false,
      BACA: false,
      BLBR: false,
      BRFF: false,
      BRFF1: false,
      RFF1: "",
      Z1: "",
      BCUI: false,
      CUI: "",
      Z2: "",
      UNZ: "",
      BUNH: false,
      BDTM: false,
      EDILogID: 5001,
      Email: this.emailRecipients[0] || "",
      SiteCode: "SITE123",
      Operator: this.operatorForm.get("OperatorName")?.value || "",
      IsActive: isActiveBoolean,
      GeoCode: this.operatorForm.get("GeoCode")?.value || "",
      EmptyType: this.operatorForm.get("EmptyType")?.value || "",
    };

    this.masterService
      .updateEdi(formData)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (response: any) => {
          const message =
            response.description || "Edi Code Updated Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.onReset();
          this.router.navigate(["masters/edi-configuration"]);
        },
        error: (error) => {
          console.error("Error updating Edi:", error);
          // Log the error details for debugging
          if (error.error) {
            console.error("Error details:", error.error);
          }
        },
      });
  }
}
