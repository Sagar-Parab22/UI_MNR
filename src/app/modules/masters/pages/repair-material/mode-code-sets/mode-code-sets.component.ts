import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { AddModeCodeComponent } from "./add-mode-code/add-mode-code.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ModeCodeSetListComponent } from "./mode-code-set-list/mode-code-set-list.component";
import { ActivatedRoute, Router } from "@angular/router";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { MastersService } from "../../../services/masters.service";
import { getAuditFields } from "../../../../../shared/utils/form.utils";

@Component({
  selector: "app-mode-code-sets",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    ModeCodeSetListComponent,
  ],
  templateUrl: "./mode-code-sets.component.html",
  styleUrl: "./mode-code-sets.component.css",
})
export class ModeCodeSetsComponent {
  repairForm!: FormGroup;
  isPanelOpen = true;
  isSubmitting = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  codeSetId: string;
  operationType: string;
  codeSetData: any;
  error: string | null = null;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.repairForm = this.fb.group({
      ID: 0,
      SiteId: 4,
      Code: ["", Validators.required],
      Name: ["", Validators.required],
      IsMode: [true, Validators.required],
      IsBoxUnitReq: [true, Validators.required],
      IsPartReq: [true, Validators.required],
      IsActive: [true, Validators.required],
      CrtBy: 4,
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    this.route.queryParams.subscribe((params) => {
      this.codeSetId = params["id"];
      if (Number(this.codeSetId) > 0) {
        this.operationType = "Edit";

        this.masterService.viewModeCodeSetById(this.codeSetId).subscribe(
          (data: any) => {
            this.codeSetData = data[0];
            this.repairForm.patchValue(data[0]);
            console.log(this.codeSetData);
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      } else {
        this.operationType = "Add";
      }
    });
  }

  toggleForm(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onSubmit(): void {
    if (this.repairForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    console.log("Form Data:", this.repairForm.value);

    if (this.operationType == "Add") {
      this.masterService.addModeCodeSet(this.repairForm.value).subscribe({
        next: (response) => {
          console.log("Mode Code Set added successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.repairForm.reset();
          this.sharedService.setSuccessMessage(
            "Mode Code Set Code added successfully."
          );
          this.router.navigate([
            "masters/repair-material/mode-code-sets/add-component",
          ]);
        },
        error: (error) => {
          console.error("Error adding Mode Code Set:", error);
          this.isSubmitting = false;
        },
      });
    } else {
      this.masterService.updateModeCodeSet(this.repairForm.value).subscribe({
        next: (response) => {
          console.log("Mode Code Set updated successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.repairForm.reset();
          this.sharedService.setSuccessMessage(
            "Mode Code Set updated successfully."
          );
          this.router.navigate([
            "masters/repair-material/mode-code-sets/add-component",
          ]);
        },
      });
    }
  }

  checkCode(event: any): void {
    let code = event.target.value;
    if (!code) return;

    this.masterService.viewModeCodeSet().subscribe({
      next: (response: any) => {
        const location = response.find(
          (loc: any) => loc.Code.toLowerCase() === code.toLowerCase()
        );
        if (location) {
          this.repairForm.get("Code")?.setErrors({ duplicate: true });
          this.error = "This code already exists";
        } else {
          this.repairForm.get("Code")?.setErrors(null);
          this.error = null;
        }
      },
      error: (err) => {
        console.error("Error checking code:", err);
        this.error = "Error checking code availability";
      },
    });
  }

  onCancel(): void {
    this.repairForm.reset({ IsActive: true });
    this.router.navigate(["masters/repair-material"]);
  }

  onReset(): void {
    if (this.operationType === "Edit" && this.codeSetData) {
      const currentCode = this.codeSetData.Code;
      this.repairForm.reset({
        Code: currentCode,
        IsActive: true,
        IsMode: true,
        IsBoxUnitReq: true,
        IsPartReq: true,
      });
    } else {
      this.repairForm.reset({
        Code: "",
        Name: "",
        IsMode: true,
        IsBoxUnitReq: true,
        IsPartReq: true,
        IsActive: true,
      });
    }
  }
}
