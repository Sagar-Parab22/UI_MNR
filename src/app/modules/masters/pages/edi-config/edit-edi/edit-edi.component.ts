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

  communicationVisibility = {
    ftpPath: false,
    sftpKeyPath: false,
    sftpHost: false,
    toAddress: true,
    ccAddress: true,
    bccAddress: true,
    subject: true,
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
    return this.operatorForm.get("ToAddress") as FormArray;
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
      ccAddress: ["", [Validators.email]],
      bccAddress: ["", [Validators.email]],
      Subject: [""],
      Frequency: ["", Validators.required],
      FTPPath: [""],
      SFTPKeyPath: [""],
      SFTPHostKey: [""],
      Status: ["", Validators.required],
      SiteID: [4],
      OperatorID: [101],
      SiteTranslation: [""],
      FrequencyDesc: [""],
      FrequencyCode: [""],
      OperatorPool: [""],
      UNB: [""],
      A1: [""],
      A2: [""],
      A3: [""],
      A4: [""],
      A5: [""],
      UNH: [""],
      DTM: [""],
      B1: [""],
      RFF: [""],
      C1: [""],
      ACA: [""],
      LBR: [""],
      G1NAD: [""],
      D1: [""],
      D2: [""],
      G2NAD: [""],
      E1: [""],
      E2: [""],
      ECI: [""],
      EQF: [""],
      DAM: [""],
      COS: [""],
      CTO: [""],
      TMA: [""],
      UNT: [""],
      BUNZ: [false],
      BUNT: [false],
      BUNB: [false],
      BECI: [false],
      BEQF: [false],
      BDAM: [false],
      BCOS: [false],
      BCTO: [false],
      BTMA: [false],
      BG2NAD: [false],
      BG1NAD: [false],
      BACA: [false],
      BLBR: [false],
      BRFF: [false],
      BRFF1: [false],
      RFF1: [""],
      Z1: [""],
      BCUI: [false],
      CUI: [""],
      Z2: [""],
      UNZ: [""],
      BUNH: [false],
      BDTM: [false],
      EDILogID: [0],
      Email: [""],
      SiteCode: [""],
      Operator: [""],
      IsactiveNX: [true],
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
      ccAddress: false,
      bccAddress: false,
      subject: false,
    };

    switch (selectedValue) {
      case "1740": // FTP
        this.communicationVisibility.ftpPath = true;
        break;
      case "1741": // EMAIL
        this.communicationVisibility.toAddress = true;
        this.communicationVisibility.ccAddress = true;
        this.communicationVisibility.bccAddress = true;
        this.communicationVisibility.subject = true;
        break;
      case "1742": // ALL
        this.communicationVisibility = {
          ftpPath: true,
          sftpKeyPath: true,
          sftpHost: true,
          toAddress: true,
          ccAddress: true,
          bccAddress: true,
          subject: true,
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
          // Clear existing email recipients
          while (this.emailRecipientsFormArray.length) {
            this.emailRecipientsFormArray.removeAt(0);
          }

          // Patch form values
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
            Status: firstRow.Status || "",
            FTPPath: firstRow.FTPPath || "",
            SFTPKeyPath: firstRow.SFTPKeyPath || "",
            SFTPHostKey: firstRow.SFTPHostKey || "",
            ToAddress: firstRow.ToAddress || "",
            CCAddress: firstRow.CCAddress || "",
            BCCAddress: firstRow.BCCAddress || "",
            Subject: firstRow.Subject || "",
          });

          // Add email recipients if any
          if (firstRow.ToAddress && Array.isArray(firstRow.ToAddress)) {
            firstRow.ToAddress.forEach((email) => {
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

  addEmail(): void {
    const email = this.operatorForm.get("ToAddress")?.value?.trim();

    if (
      email &&
      this.operatorForm.get("ToAddress")?.valid &&
      !this.emailRecipients.includes(email)
    ) {
      this.addEmailToFormArray(email);
      this.operatorForm.get("ToAddress")?.reset();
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

    // Format the data according to the backend requirements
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
      IsActive: true,
      CrtByTokenID: UserUtil.getUserDetailID(),
      CrtDate: new Date().toISOString(),
      MdByTokenID: null,
      MdDate: null,
      IsactiveNX: true,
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
      Status: this.operatorForm.get("Status")?.value || "Active",
      GeoCode: this.operatorForm.get("GeoCode")?.value || "",
      EmptyType: this.operatorForm.get("EmptyType")?.value || "",
    };

    this.masterService
      .updateEdi(formData)
      .pipe(finalize(() => (this.isSubmitting = false)))
      .subscribe({
        next: (response) => {
          this.sharedService.triggerRefresh();
          this.onReset();
          this.sharedService.setSuccessMessage("Edi updated successfully.");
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
