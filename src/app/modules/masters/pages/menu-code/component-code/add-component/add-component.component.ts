import { Component, DebugElement, inject } from "@angular/core";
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
import { UppercaseDirective } from "../../../../../../shared/directives/uppercase.directive";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-add-component",
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
    UppercaseDirective,
  ],
  templateUrl: "./add-component.component.html",
  styleUrl: "./add-component.component.css",
})
export class AddComponentComponent {
  showForm: boolean = true;
  componentForm!: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  componentId: string;
  operationType: string;
  componentData: any;
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.componentForm = this.fb.group({
      ID: [0],
      Code: ["", Validators.required],
      Name: ["", Validators.required],
      LongName: [""],
      // frName: [''],
      IsActive: [true],
      crtByTokenID: [UserUtil.getUserDetailID()],
      mdByTokenID: [UserUtil.getUserDetailID()],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    this.route.queryParams.subscribe((params) => {
      this.componentId = params["id"];
      if (Number(this.componentId) > 0) {
        this.operationType = "Edit";

        this.masterService.viewComponentById(this.componentId).subscribe(
          (data: any) => {
            this.componentData = data[0];
            this.componentForm.patchValue(data[0]);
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
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.componentForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    if (this.operationType == "Add") {
      this.masterService.addComponent(this.componentForm.value).subscribe({
        next: (response: any) => {
          if (response.messages && response.messages.length > 0) {
            const message = response.messages[0];
            if (message.description) {
              const message =
                response.description || "Component Code Added Successfully.";
              const type = response.type === "SUCCESS" ? "success" : "success";
              this.sharedService2.setStatusMessage(message, type);
              this.statusMessage = message;
              this.statusType = type;
              this.componentForm.reset();
            }
            if (message.code) {
              let locationId = message.code;
            }
          }
          setTimeout(() => {
            window.location.reload();
          }, 2000);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.componentForm.reset();
        },
        error: (error) => {
          console.error("Error adding component:", error);
          this.isSubmitting = false;
        },
      });
    } else {
      this.masterService.updateComponent(this.componentForm.value).subscribe({
        next: (response: any) => {
          const message =
            response.description || "Component Code Updated Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.isSubmitting = false;
          this.componentForm.reset();
          this.router.navigate(["masters/menu-code"]);
        },
        error: (error) => {
          console.error("Error updating component:", error);
          this.isSubmitting = false;
        },
      });
    }
  }

  onReset(): void {
    const currentCode = this.componentForm.get("Code")?.value;
    const currentIsActive = this.componentForm.get("IsActive")?.value;
    this.componentForm.reset();
    this.componentForm.patchValue({
      Code: currentCode,
      IsActive: currentIsActive ?? true,
    });
  }
  onCancel(): void {
    this.componentForm.reset({ IsActive: true });
    this.router.navigate(["masters/menu-code"]);
  }

  checkCode(event: any): void {
    const code = event.target.value?.trim();
    if (!code) return;
    this.masterService.getComponentList().subscribe({
      next: (response: any) => {
        const existingCode = response.find(
          (item: any) => item.Code.toLowerCase() === code.toLowerCase()
        );
        if (existingCode) {
          this.componentForm.get("Code")?.setErrors({ duplicate: true });
        } else {
          this.componentForm.get("Code")?.setErrors(null);
        }
      },
      error: (error) => {
        console.error("Error checking code:", error);
      },
    });
  }
}
