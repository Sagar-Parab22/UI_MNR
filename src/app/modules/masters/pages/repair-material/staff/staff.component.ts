import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { StaffListComponent } from "./staff-list/staff-list.component";
import { MastersService } from "../../../services/masters.service";
import { getAuditFields } from "../../../../../shared/utils/form.utils";
import { ActivatedRoute, Router } from "@angular/router";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";

@Component({
  selector: "app-staff",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    StaffListComponent,
  ],
  templateUrl: "./staff.component.html",
  styleUrl: "./staff.component.css",
})
export class StaffComponent {
  repairStaffForm: FormGroup;
  isPanelOpen = true;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  staffId: string;
  operationType: string;
  staffData: any;
  error: string | null = null;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.repairStaffForm = this.fb.group({
      Id: [0],
      Code: ["", Validators.required],
      IsActive: [true, Validators.required],
      Name: ["", Validators.required],
      CategoryId: [null, Validators.required],
      SkillLevel: ["", [Validators.required, Validators.min(1)]],
      SiteId: [Number("4")], // change to siteId
      crtByTokenID: [Number("1234")],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    this.route.queryParams.subscribe((params) => {
      this.staffId = params["id"];
      if (Number(this.staffId) > 0) {
        this.operationType = "Edit";

        this.masterService.viewStaffById(this.staffId).subscribe(
          (data: any) => {
            this.staffData = data[0];
            this.repairStaffForm.patchValue(data[0]);
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      } else {
        this.operationType = "Add";
      }
    });

    this.masterService.getRepairStaff();
  }

  toggleForm() {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onCancel(): void {
    this.repairStaffForm.reset({ IsActive: true });
    this.router.navigate(["masters/repair-material"]);
  }

  onReset(): void {
    if (this.operationType === "Edit" && this.staffData) {
      const currentCode = this.staffData.Code;

      this.repairStaffForm.reset({
        Code: currentCode,
        IsActive: true,
      });
    } else {
      this.repairStaffForm.reset({
        IsActive: true,
      });
    }
  }

  // onSubmit() {
  //   if (this.repairStaffForm.valid) {
  //     this.isSubmitting = true;
  //     console.log(this.repairStaffForm.value);
  //     // You can handle the form submission here (e.g., call an API).
  //     // After submission, reset the form or show a success message.
  //     this.isSubmitting = false;
  //     this.masterService.addStaff(this.repairStaffForm.value).subscribe({
  //       next: (res) => {
  //         console.log(res);
  //       },
  //       error: (err) => {
  //         console.log(err);
  //       },
  //       complete: () => {
  //         console.log('complete');
  //       },
  //     })

  //   }
  // }

  onSubmit(): void {
    if (this.repairStaffForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    if (this.operationType == "Add") {
      this.masterService.addStaff(this.repairStaffForm.value).subscribe({
        next: (response) => {
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.repairStaffForm.reset();
          this.sharedService.setSuccessMessage(
            "Repair Staff added successfully."
          );
          this.masterService.getStaffList();
        },
        error: (error) => {
          console.error("Error adding component:", error);
          this.isSubmitting = false;
        },
      });
    } else {
      this.masterService.updateStaff(this.repairStaffForm.value).subscribe({
        next: (response) => {
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.repairStaffForm.reset();
          this.sharedService.setSuccessMessage(
            "Repair Staff updated successfully."
          );
          this.masterService.getStaffList();
          this.router.navigate(["masters/repair-material/staff/add"]);
        },
      });
    }
  }

  checkCode(event: any): void {
    const code = event.target.value?.trim();
    if (!code) return;
    this.masterService.getStaffList().subscribe({
      next: (response: any) => {
        const existingCode = response.find(
          (item: any) => item.Code.toLowerCase() === code.toLowerCase()
        );
        if (existingCode) {
          this.repairStaffForm.get("Code")?.setErrors({ duplicate: true });
        } else {
          this.repairStaffForm.get("Code")?.setErrors(null);
        }
      },
      error: (error) => {
        console.error("Error checking code:", error);
      },
    });
  }
}
