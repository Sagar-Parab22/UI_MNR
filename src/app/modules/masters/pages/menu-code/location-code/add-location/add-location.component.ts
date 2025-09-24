import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { NzButtonModule } from "ng-zorro-antd/button";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../../services/masters.service";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { getAuditFields } from "../../../../../../shared/utils/form.utils";
import { ActivatedRoute, Router } from "@angular/router";
import { MultiSelectDropdownComponent } from "../../../../../../shared/components/multi-select-dropdown/multi-select-dropdown.component";
import { Location } from "@angular/common";
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from "rxjs";
import { UppercaseDirective } from "../../../../../../shared/directives/uppercase.directive";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-add-location",
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    ReactiveFormsModule,
    NzIconModule,
    MultiSelectDropdownComponent,
    UppercaseDirective,
  ],
  templateUrl: "./add-location.component.html",
  styleUrl: "./add-location.component.css",
})
export class AddLocationComponent {
  showForm: boolean = true;
  locationForm!: FormGroup;
  isSubmitting: boolean = false;
  error: string | null = null;
  private readonly destroy$ = new Subject<void>();
  public masterService = inject(MastersService);
  private readonly sharedService = inject(SharedDataService);
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  locationId: string;
  operationType: string = "Add";
  locationData: any;
  select_id: any;
  selectedRepairInfo: any[] = [];
  activeTab: number = 1;

  repairForm: FormGroup;

  constructor() {
    this.repairForm = this.fb.group({
      repairIds: [[], Validators.required],
    });
  }

  ngOnInit(): void {
    this.initForm();
    this.setupCodeValidation();
    this.loadLocationData();
    this.loadMasterData();
  }

  private loadLocationData(): void {
    this.route.queryParams.subscribe((params) => {
      this.locationId = params["id"];
      if (Number(this.locationId) > 0) {
        this.operationType = "Edit";
        this.loadLocationById(this.locationId);
      }
    });
  }

  private loadLocationById(id: string): void {
    this.masterService.viewLocationById(id).subscribe({
      next: (data: any) => {
        this.locationData = data;
        this.locationForm.patchValue({
          ID: data.id,
          Code: data.code,
          Name: data.name,
          LongName: data.longName,
          IsActive: data.isActive,
          componentIds: data.componentIds,
          repairIds: data.repairIds,
        });
      },
      error: (error) => {
        console.error("Error fetching location data:", error);
        this.error = "Failed to load location data";
      },
    });
  }

  private loadMasterData(): void {
    this.masterService.getMapList();
    this.masterService.getRepairItemList();
    this.masterService.getcomponentList();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.locationForm = this.fb.group({
      ID: [0],
      Code: ["", [Validators.required]],
      Name: ["", Validators.required],
      LongName: [""],
      IsActive: [true],
      componentIds: [""],
      repairIds: [""],
      crtByTokenID: [UserUtil.getUserDetailID()],
      mdByTokenID: [UserUtil.getUserDetailID()],
      ...getAuditFields(
        this.fb,
        this.operationType === "Edit" ? "edit" : "create"
      ).controls,
    });
  }

  private setupCodeValidation(): void {
    this.locationForm
      .get("Code")
      ?.valueChanges.pipe(
        takeUntil(this.destroy$),
        debounceTime(500),
        distinctUntilChanged()
      )
      .subscribe((code) => {
        if (code && this.operationType === "Add") {
          this.checkCode(code);
        }
      });
  }

  checkCode(event: any): void {
    const code = this.locationForm.get("Code")?.value?.trim();
    const name = this.locationForm.get("Name")?.value?.trim();

    if (!code && !name) return;

    this.masterService.getLocation().subscribe({
      next: (response: any) => {
        // Find if code exists
        const duplicateCode = code
          ? response.find(
              (loc: any) =>
                loc.Code.toLowerCase() === code.toLowerCase() &&
                String(loc.ID) !== String(this.locationId) // Exclude current record
            )
          : null;

        const duplicateName = name
          ? response.find(
              (loc: any) =>
                loc.Name.toLowerCase() === name.toLowerCase() &&
                String(loc.ID) !== String(this.locationId) // Exclude current record
            )
          : null;

        // Handle errors on Code control
        if (duplicateCode) {
          this.locationForm.get("Code")?.setErrors({ duplicate: true });
          this.error = "This code already exists";
        } else {
          this.locationForm.get("Code")?.setErrors(null);
          if (!duplicateName) this.error = null;
        }

        // Handle errors on Name control
        if (duplicateName) {
          this.locationForm.get("Name")?.setErrors({ duplicate: true });
          this.error = "This name already exists";
        } else {
          this.locationForm.get("Name")?.setErrors(null);
          if (!duplicateCode) this.error = null;
        }
      },
      error: (err) => {
        console.error("Error checking code or name:", err);
        this.error = "Error checking availability";
      },
    });
  }

  onSubmit(): void {
    if (this.locationForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    if (this.operationType == "Add") {
      this.masterService.addLocation(this.locationForm.value).subscribe({
        next: (response: any) => {
          const message =
            response.description || "Location Code Added Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.locationForm.reset();
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.navigateToLocationList();
        },
        error: (error) => {
          console.error("Error adding component:", error);
          this.error = "Failed to add location";
          this.isSubmitting = false;
        },
      });
    } else {
      // For edit operation, include prevComponentIds and prevRepairIds
      const editPayload = {
        ...this.locationForm.value,

        componentIds: this.locationForm.get("componentIds")?.value || [],
        repairIds: this.locationForm.get("repairIds")?.value || [],

        prevComponentIds: this.locationData?.componentIds || [],
        prevRepairIds: this.locationData?.repairIds || [],
      };
      this.masterService.updateLocation(editPayload).subscribe({
        next: (response: any) => {
          const message =
            response.description || "Location Code Updated Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.isSubmitting = false;
          this.locationForm.reset();
          this.navigateToLocationList();
        },
        error: (error) => {
          console.error("Error updating location:", error);
          this.error = "Failed to update location";
          this.isSubmitting = false;
        },
      });
    }
  }

  onReset(): void {
    const currentCode = this.locationForm.get("Code")?.value;
    const currentIsActive = this.locationForm.get("IsActive")?.value;
    this.locationForm.reset();
    this.locationForm.patchValue({
      Code: currentCode,
      IsActive: currentIsActive ?? true,
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onCancel(): void {
    if (this.operationType === "Add") {
      this.locationForm.reset({ IsActive: true });
      this.error = null;
    } else {
      this.navigateToLocationList();
    }
  }

  onBack(): void {
    this.router.navigate(["/masters/menu-code"]);
  }

  private navigateToLocationList(): void {
    this.router.navigate(["/masters/menu-code"], {
      queryParams: { activeTab: 1 },
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  repairTypeChanged(selectedOptions: any[]): void {
    this.selectedRepairInfo = selectedOptions;
  }
}
