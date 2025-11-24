import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, OnDestroy, Injector } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { EstimateTransactionDto } from "../../../models/estimation-creation/estimation_creation.interface";
import { Subject, takeUntil } from "rxjs";
import {
  ConditionCode,
  EstimateType,
  IsoSizeType,
  IsoSizeTypeList,
  operatorCode,
  QualityCode,
} from "./add-container.types";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { UppercaseDirective } from "../../../../../shared/directives/uppercase.directive";
import { DamageReportingService } from "../../../tabs/damage-estimation/damage-reporting/service/damage-reporting.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
@Component({
  selector: "app-add-container",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UppercaseDirective,
    SearchableDropdownComponent,
  ],
  templateUrl: "./add-container.component.html",
  styleUrl: "./add-container.component.css",
})
export class AddContainerComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  containerNoError: string = "";

  private destroy$ = new Subject<void>();
  EstimateType: any;
  isoSizeTypeOptions: IsoSizeType[] = [];
  estimateTypeOptions: EstimateType[] = [];
  isoSizeList: IsoSizeTypeList[] = [];
  qualityCode: string[] = ["Damage", "Estimated"];
  damageCode: string[] = ["TOK", "DMG"];
  yearOfManufactureList: string[] = [];
  operatorCodeList: operatorCode[] = [];
  damageQualityId: number | undefined;
  damageConditionId: number | undefined;
  qualityListLoaded = false;
  conditionListLoaded = false;
  qualityCodeList: QualityCode[] = [];
  conditionCodeList: ConditionCode[] = [];

  private containerService = inject(ContainerService);
  private filterNames: string[] = ["Estimated", "Damage"];

  containerForm: FormGroup;
  estimateType: string | undefined = "";
  containerID: string | undefined = "";
  containerData: any;
  isSubmitting: boolean = false;
  sharedService = inject(SharedDataService);
  damageService = inject(DamageReportingService);
  sharedService2 = inject(SharedDataService2);
  ManufactureName: any;
  manufacturerCode: number | undefined = 0;

  constructor(
    public inject: Injector,
    private fb: FormBuilder,
    private router: Router
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.initForm();
    this.getEstimateType();
    this.getOperatorCode();
    this.getQualityCode();
    this.getConditionCode();
    this.getYearOfManufacture();
    this.getManufactureName();
    this.setCurrentDateTime();
  }

  private initForm(): void {
    this.containerForm = this.fb.group({
      ContainerNo: [
        "",
        [Validators.required, Validators.pattern(/^[A-Z]{3}U\d{6}\d$/)],
      ], // Container Number/ID
      EstimateType: ["", Validators.required], // Estimate Type
      OperatorId: ["", Validators.required], ///  Operator Code/Name
      OPSSizeType: ["", Validators.required], // Depot Size/Type
      SzTypeId: ["", Validators.required], // Container ISO Size/Type
      QualityId: ["", Validators.required], //  Quality Code
      DamageId: ["", Validators.required], // Condition Code
      CSCPlateNo: [""], // CSC Plate Number
      ManfMonthYr: [""], // Year of Manufacture
      ContPayLoad: [""], // Container Payload (kgs)
      ContTareWt: [""], // Container Tare Weight (kgs)
      TranspName: [""], // Transporter Name
      ACEPNo: [""], //
      TruckNo: [""], // Truck Number
      DriverName: [""], // DriverName
      DriverLSCNo: [""], // Driver's Licence Number
      GeoId: [4], //
      CrtBy: [UserUtil.getUserDetailID()?.toString()], // Added for completeness
      PhysicalInFlw: [""],
      MFgCode: [""],
      EIRNo: [""],
    });
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.router.navigate(["/container"]);
  }

  getEstimateType(): void {
    this.containerService
      .getEstimateType()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.estimateTypeOptions = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }

  getOperatorCode(): void {
    this.containerService
      .getOperatorCode()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.operatorCodeList = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }

  onOperatorCodeChange(event: Event): void {
    const selectedOperatorCode = (event.target as HTMLSelectElement).value;
    this.getIsoSizeType();
  }

  getIsoSizeType(): void {
    this.containerService
      .getIsoSizeType()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: IsoSizeType[]) => {
          this.isoSizeTypeOptions = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }

  onDepotSizeChange(event: any): void {
    const selectedDepotSize = event.Id;
    const isoSizeTypeOption = this.isoSizeTypeOptions.find(
      (option) => option.Id === Number(selectedDepotSize)
    );
    if (isoSizeTypeOption) {
      this.getIsoSizeList(isoSizeTypeOption.OperatorSizeType);
    }
  }

  getIsoSizeList(estimateType: string): void {
    this.containerService
      .getIsoSizeList(estimateType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          this.isoSizeList = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }

  getQualityCode(): void {
    this.containerService
      .getQualityCode()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          const filteredNames = data.filter((item) =>
            this.qualityCode.includes(item.Name)
          );
          this.qualityCodeList = filteredNames;
          const damageOption = filteredNames.find(
            (item) => item.Name === "Damage"
          );
          if (damageOption) {
            this.damageQualityId = damageOption.ID;
          }

          this.qualityListLoaded = true;
          this.checkListsLoaded();
        },
        error: (error) => {
          this.qualityListLoaded = true;
        },
      });
  }

  getConditionCode(): void {
    this.containerService
      .getConditionCode()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: ConditionCode[]) => {
          this.conditionCodeList = data;
          const damageOption = data.find(
            (item) => item.DamageCode === "DMG/DAMAGE"
          );
          if (damageOption) {
            this.damageConditionId = damageOption.DMDamageId;
          }

          this.conditionListLoaded = true;
          this.checkListsLoaded();
        },
        error: (error) => {
          this.conditionListLoaded = true;
        },
      });
  }

  checkListsLoaded(): void {
    if (this.qualityListLoaded && this.conditionListLoaded) {
      if (this.damageQualityId && this.damageConditionId) {
        this.setupConditionalConditionCode();
      }
    }
  }

  setupConditionalConditionCode(): void {
    const qualityControl = this.containerForm.get("QualityId");
    const conditionControl = this.containerForm.get("DamageId");

    if (
      !qualityControl ||
      !conditionControl ||
      !this.damageQualityId ||
      !this.damageConditionId
    ) {
      return;
    }

    qualityControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((qualityId) => {
        const isDamageSelected = Number(qualityId) === this.damageQualityId;

        // Start with the required validator
        let newValidators = [Validators.required];

        if (isDamageSelected) {
          // 1. Automatically set Condition Code to DMG/DAMAGE
          conditionControl.setValue(this.damageConditionId, {
            emitEvent: false,
          });

          // 2. ADD THE CUSTOM VALIDATOR to enforce the value
          newValidators.push(this.mustBeDamageValidator.bind(this));

          // 3. IMPORTANT: Re-enable the control (or ensure it's enabled)
          // Since you removed disable(), we ensure it's treated as enabled by the form
          conditionControl.enable({ emitEvent: false });
        } else {
          // If Quality Code is NOT Damage, revert to default validators and ensure it's enabled
          conditionControl.enable({ emitEvent: false });
        }

        // Apply the new validators and run validation check immediately
        conditionControl.setValidators(newValidators);
        conditionControl.updateValueAndValidity();
      });
  }

  mustBeDamageValidator(
    control: AbstractControl
  ): { [key: string]: any } | null {
    // Checks if the value is anything other than the required DMG/DAMAGE ID
    if (control.value && Number(control.value) !== this.damageConditionId) {
      return { mustBeDamage: true }; // Custom error key
    }
    return null;
  }

  setCurrentDateTime(): void {
    // Set current date and time in the proper format
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const currentDateTime = `${year}-${month}-${day}T${hours}:${minutes}`;
    this.containerForm.patchValue({
      PhysicalInFlw: currentDateTime,
    });
  }

  getYearOfManufacture(): void {
    this.containerService
      .getManufacturerYears()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.yearOfManufactureList = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }

  getManufactureName(): void {
    this.damageService
      .getManufactureName()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.ManufactureName = data;
        },
        error: (error) => {
          this.logger?.error(error);
        },
      });
  }
  onEstimateTypeChange(event: Event): void {
    const selectedEstimateType = (event.target as HTMLSelectElement).value;

    const estimateCode = this.estimateTypeOptions.find(
      (option) => option.Id === Number(selectedEstimateType)
    )?.Code;
    this.estimateType = estimateCode;
    const MfgName = this.containerForm.get("MFgCode");
    if (this.estimateType == "B" || this.estimateType == "U") {
      if (MfgName) {
        MfgName.setValidators(Validators.required);
        MfgName.updateValueAndValidity();
      }
    } else {
      if (MfgName) {
        const mfgNameControl = this.containerForm.get("MFgCode");
        if (mfgNameControl) {
          mfgNameControl.setValue("");
        }
        MfgName.clearValidators();
        MfgName.updateValueAndValidity();
      }
    }
    // this.sharedService.setErrorMessage("Invalid Estimate Type selected.");
    //  this.EstimateType = this.estimateTypeOptions.filter(a=>a.Id== Number(selectedEstimateType))[0].Code;
  }

  onManufacturerChange(event: Event): void {
    const selectedManufacturer = (event.target as HTMLSelectElement).value;
    const manufacturer = this.ManufactureName.find(
      (option: any) => option.Id === Number(selectedManufacturer)
    );
    this.manufacturerCode = manufacturer.Code;
    if (manufacturer) {
      this.containerForm.patchValue({
        MfgName: manufacturer.Code,
      });
    }
  }

  Submit(): void {
    if (this.containerForm.valid) {
      const formValue = this.containerForm.value;

      const dto: EstimateTransactionDto = {
        ...formValue,
        CrtBy: String(UserUtil.getUserDetailID()?.toString()),
        OperatorId: Number(formValue.OperatorId),
        EstimateType: String(this.estimateType),
        OPSSizeType: String(formValue.OPSSizeType),
        SzTypeId: String(formValue.SzTypeId),
        QualityId: String(formValue.QualityId),
        DamageId: String(formValue.DamageId),
        ContPayLoad: Number(formValue.ContPayLoad),
        ContTareWt: Number(formValue.ContTareWt),
        GeoId: Number(formValue.GeoId),
        MFgCode: String(this.manufacturerCode),
        MfgName: String(this.manufacturerCode),
        PhysicalInFlw: String(formValue.PhysicalInFlw),
      };
      this.isSubmitting = true;

      this.containerService.saveContainer(dto).subscribe({
        next: (response: any) => {
          const message =
            response.description || "External Container Added Successfully.";
          const type = response.type === "ERROR" ? "error" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.isSubmitting = false;
          this.router.navigate(["/container"]);
        },
        error: (error) => {
          const message = error?.error?.description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
          this.router.navigate(["/container"]);
          this.isSubmitting = false;
        },
      });
    } else {
      this.markFormGroupTouched(this.containerForm);
    }
  }

  onCancel(): void {
    this.containerForm.reset();
    this.router.navigate(["/container"]);
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.containerForm.get(fieldName);
    return control
      ? control.invalid && (control.dirty || control.touched)
      : false;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }

  onReset(): void {
    this.containerForm.reset();
  }
  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onContainerNumberChange() {
    const control = this.containerForm.get("ContainerNo");
    const value = control?.value;

    if (!value) {
      this.containerNoError = "Container number is required.";
    } else if (!this.isValidContainerNumber(value)) {
      this.containerNoError =
        "Invalid container number format (e.g., ABCU1234567).";
    } else {
      this.containerNoError = ""; // Clear error
    }
  }

  isValidContainerNumber(containerNo: string): boolean {
    const pattern = /^[A-Z]{3}U\d{6}\d$/;
    return pattern.test(containerNo);
  }
}
