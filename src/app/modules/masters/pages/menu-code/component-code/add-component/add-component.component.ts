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
import { LoaderComponent } from "../../../../../../shared/components/loader/loader.component";

@Component({
  selector: "app-add-component",
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
    LoaderComponent,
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
  loading: boolean = false;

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
      crtByTokenID: [0],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    this.route.queryParams.subscribe((params) => {
      this.componentId = params["id"];

      if (Number(this.componentId) > 0) {
        this.operationType = "Edit";

        this.masterService.viewComponentById(this.componentId).subscribe(
          (data: any) => {
            this.loading = true;
            this.componentData = data[0];
            this.componentForm.patchValue(data[0]);
            console.log(this.componentData);
            this.loading = false;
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
    console.log("Form Data:", this.componentForm.value);
    if (this.operationType == "Add") {
      this.masterService.addComponent(this.componentForm.value).subscribe({
        next: (response: any) => {
          if (response.messages && response.messages.length > 0) {
            const message = response.messages[0];
            if (message.description) {
              this.sharedService.setSuccessMessage(message.description);
              this.componentForm.reset();
            }
            if (message.code) {
              let locationId = message.code;
              console.log("Location ID:", locationId);
            }
          }
          setTimeout(() => {
            window.location.reload();
          }, 2000);
          console.log("Component added successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.componentForm.reset();
          this.loading = false;
        },
        error: (error) => {
          console.error("Error adding component:", error);
          this.isSubmitting = false;
          this.loading = false;
        },
      });
    } else {
      this.masterService.updateComponent(this.componentForm.value).subscribe({
        next: (response) => {
          console.log("Component updated successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.componentForm.reset();
          this.sharedService.setSuccessMessage(
            "Component Code updated successfully."
          );
          this.router.navigate(["masters/menu-code"]);
          this.loading = false;
        },
        error: (error) => {
          console.error("Error updating component:", error);
          this.isSubmitting = false;
          this.loading = false;
        },
      });
    }
  }

  onReset(): void {
    this.componentForm.reset({ IsActive: true });
  }
  onCancel(): void {
    this.componentForm.reset({ IsActive: true });
    this.router.navigate(["masters/menu-code"]);
  }

  checkCode(event: any): void {
    const code = event.target.value?.trim();
    if (!code) return;
    this.masterService.viewComponent().subscribe({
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
