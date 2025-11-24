import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzButtonModule } from "ng-zorro-antd/button";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ListCountryComponent } from "../list-country/list-country.component";
import { MastersService } from "../../../../services/masters.service";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { Router } from "@angular/router";
import { UppercaseDirective } from "../../../../../../shared/directives/uppercase.directive";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-add-country",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    ListCountryComponent,
    ReactiveFormsModule,
    UppercaseDirective,
  ],
  templateUrl: "./add-country.component.html",
  styleUrl: "./add-country.component.css",
})
export class AddCountryComponent implements OnInit {
  showForm: boolean = true;
  countryForm!: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  error: string | null = null;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.countryForm = this.fb.group({
      ID: [0],
      Code: ["", [Validators.required, Validators.maxLength(5)]],
      Name: [
        "",
        [
          Validators.required,
          Validators.pattern(/^[A-Za-z]+( [A-Za-z]+)*( )?$/),
        ],
      ],

      IsActive: [true],
      CrtByTokenID: [UserUtil.getUserDetailID()],
      MdByTokenID: [UserUtil.getUserDetailID()],
      MdDate: [null],
    });
  }
  allowOnlyAlphabets(event: KeyboardEvent) {
    const char = String.fromCharCode(event.keyCode || event.which);
    const input = event.target as HTMLInputElement;
    const currentValue = input.value;

    const isAlpha = /^[a-zA-Z]$/.test(char);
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

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  // onSubmit(): void {
  //   if (this.countryForm.invalid) {
  //     return;
  //   }

  //   this.isSubmitting = true;
  //   // Simulate an API call or logic here
  //   setTimeout(() => {
  //     this.isSubmitting = false;
  //   }, 1000);
  // }

  onSubmit(): void {
    if (this.countryForm.valid) {
      this.isSubmitting = true; // ✅ Add this line
      this.masterService.addCountry(this.countryForm.value).subscribe({
        next: (response: any) => {
          this.sharedService.triggerRefresh();
          const message =
            response.description || "Country Code Added Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.isSubmitting = false;
          this.sharedService.triggerRefresh();
          this.countryForm.reset();
        },
        error: (err) => {
          console.error("Error adding country:", err);
          this.isSubmitting = false; // ✅ Ensure it's reset on error
        },
      });
    } else {
    }
  }

  checkCode(event: any): void {
    let code = event.target.value;
    if (!code) return;

    this.masterService.viewCountry().subscribe({
      next: (response: any) => {
        const location = response.find(
          (loc: any) => loc.Code.toLowerCase() === code.toLowerCase()
        );
        if (location) {
          this.countryForm.get("Code")?.setErrors({ duplicate: true });
          this.error = "This code already exists";
        } else {
          this.countryForm.get("Code")?.setErrors(null);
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
    this.countryForm.reset();
  }
}
