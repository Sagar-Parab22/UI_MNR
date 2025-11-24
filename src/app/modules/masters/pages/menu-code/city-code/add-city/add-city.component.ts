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
import { CountryResponse } from "../../../../models/country-code/country.interface";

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
  countryList: CountryResponse[] = [];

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
    this.masterService.getCountryList().subscribe({
      next: (response: CountryResponse[]) => {
        this.countryList = response;
      },
      error: (error) => {},
    });
    this.cityForm
      .get("CountryId")
      ?.valueChanges.subscribe(() => this.checkCode());
    this.cityForm.get("Code")?.valueChanges.subscribe(() => this.checkCode());
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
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

  isUniqueCombination(arr: any[], newItem: any): boolean {
    const selectedCountry: any = this.countryList.find(
      (x: any) => x.ID === Number(newItem.CountryId)
    );

    const CountryCode = selectedCountry?.Code || selectedCountry?.code;
    const code = newItem.Code;

    if (!CountryCode || !code) {
      return true;
    }

    const isUnique = !arr.some((existingCity: any) => {
      const dbCountryCode =
        existingCity.CountryCode || existingCity.countryCode || "";
      const dbCityCode = existingCity.Code || existingCity.code || "";

      return (
        dbCountryCode.toString().toLowerCase() ===
          CountryCode.toString().toLowerCase() &&
        dbCityCode.toString().toLowerCase() === code.toString().toLowerCase()
      );
    });
    return isUnique;
  }

  checkCode(): void {
    this.cityForm.get("CountryId")?.setErrors(null);
    this.cityForm.get("Code")?.setErrors(null);
    this.error = null;

    const countryId = this.cityForm.get("CountryId")?.value;
    const code = this.cityForm.get("Code")?.value;
    if (
      this.cityForm.get("CountryId")?.hasError("required") ||
      this.cityForm.get("Code")?.hasError("required")
    ) {
      return;
    }

    if (!countryId || !code) {
      return;
    }

    this.masterService.getCityList().subscribe({
      next: (response: any) => {
        // response is the existing city list
        const isUnique = this.isUniqueCombination(
          response,
          this.cityForm.value
        );
        if (!isUnique) {
          this.cityForm.get("CountryId")?.setErrors({ duplicate: true });
          this.cityForm.get("Code")?.setErrors({ duplicate: true });
          this.error =
            "This combination of Country Code and City Code already exists.";
        } else {
          this.cityForm.get("CountryId")?.setErrors(null);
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
    const isSpace = char === " "; // Prevent non-alpha and non-space

    if (!isAlpha && !isSpace) {
      event.preventDefault();
      return;
    } // Prevent multiple spaces in a row

    if (isSpace && currentValue.endsWith(" ")) {
      event.preventDefault();
    }
  }
}
