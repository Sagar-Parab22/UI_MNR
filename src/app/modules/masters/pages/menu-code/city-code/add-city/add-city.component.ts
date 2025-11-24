import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { MastersService } from "../../../../services/masters.service";
import { UppercaseDirective } from "../../../../../../shared/directives/uppercase.directive";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-add-city",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    UppercaseDirective,
  ],
  templateUrl: "./add-city.component.html",
  styleUrl: "./add-city.component.css",
})
export class AddCityComponent {
  showForm: boolean = true;
  cityForm!: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  error: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cityForm = this.fb.group({
      ID: [0],
      CountryId: [null, Validators.required],
      Code: ["", Validators.required],
      Name: ["", Validators.required],
      LongName: [],
      IsActive: [true],
      CrtByTokenID: [UserUtil.getUserDetailID()],
    });
    this.masterService.getcountryList();
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.cityForm.invalid) {
      return;
    }
    this.isSubmitting = true;
    this.masterService.addCity(this.cityForm.value).subscribe({
      next: (response: any) => {
        this.sharedService.triggerRefresh();
        const message = response.description || "City Code Added Successfully.";
        const type = response.type === "SUCCESS" ? "success" : "success";
        this.sharedService2.setStatusMessage(message, type);
        this.statusMessage = message;
        this.statusType = type;
        this.isSubmitting = false;
        this.cityForm.reset();
      },
      error: (error) => {
        console.error("Error adding component:", error);
        this.isSubmitting = false;
      },
    });
  }

  checkCode(event: any): void {
    let code = event.target.value;
    if (!code) return;

    this.masterService.viewCity().subscribe({
      next: (response: any) => {
        const location = response.find(
          (loc: any) => loc.Code.toLowerCase() === code.toLowerCase()
        );
        if (location) {
          this.cityForm.get("Code")?.setErrors({ duplicate: true });
          this.error = "This code already exists";
        } else {
          this.cityForm.get("Code")?.setErrors(null);
          this.error = null;
        }
      },
      error: (err) => {
        console.error("Error checking code:", err);
        this.error = "Error checking code availability";
      },
    });
  }

  onReset(): void {
    this.cityForm.reset();
  }

  allowOnlyAlphabets(event: KeyboardEvent) {
    const char = String.fromCharCode(event.keyCode || event.which);
    const input = event.target as HTMLInputElement;
    const currentValue = input.value;

    const isAlpha = /^[a-zA-Z\s]+$/.test(char);
    const isSpace = char === " ";

    // Prevent non-alpha and non-space
    if (!isAlpha && !isSpace) {
      event.preventDefault();
      return;
    }

    // Prevent multiple spaces in a row
    if (isSpace && currentValue.endsWith(" ")) {
      event.preventDefault();
    }
  }
}
