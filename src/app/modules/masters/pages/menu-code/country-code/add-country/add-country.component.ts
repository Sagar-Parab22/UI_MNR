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

@Component({
  selector: "app-add-country",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    ListCountryComponent,
    ReactiveFormsModule,
    UppercaseDirective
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
      CrtByTokenID: [Number(sessionStorage.getItem("userTokenID"))],
      MdByTokenID: [null],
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
  //     console.log('Form Data:', this.countryForm.value);
  //     this.isSubmitting = false;
  //   }, 1000);
  // }

  onSubmit(): void {
    if (this.countryForm.valid) {
      this.isSubmitting = true; // ✅ Add this line
      this.masterService.addCountry(this.countryForm.value).subscribe({
        next: (response) => {
          console.log("Country added successfully:", response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.countryForm.reset();
          this.sharedService.setSuccessMessage(
            "Country Code added successfully."
          );
        },
        error: (err) => {
          console.error("Error adding country:", err);
          this.isSubmitting = false; // ✅ Ensure it's reset on error
        },
      });
    } else {
      console.log("Form is invalid");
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
