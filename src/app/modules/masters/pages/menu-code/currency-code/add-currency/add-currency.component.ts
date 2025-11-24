import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../../services/masters.service";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { UppercaseDirective } from "../../../../../../shared/directives/uppercase.directive";
import { UserUtil } from "../../../../../../shared/utils/userDetails.utils";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-add-currency",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    UppercaseDirective,
  ],
  templateUrl: "./add-currency.component.html",
  styleUrl: "./add-currency.component.css",
})
export class AddCurrencyComponent {
  showForm: boolean = true;
  currencyForm: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  error: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.currencyForm = this.fb.group({
      Code: ["", [Validators.required, Validators.pattern("^[A-Za-z]+$")]],
      Name: ["", Validators.required],
      LongName: [""],
      IsInvoice: [true],
      IsTariff: [true],
      IsActive: [true],
      CrtByTokenID: [UserUtil.getUserDetailID()],
      MdByTokenID: [null],
      MdDate: [null],
      SiteID: [4],
      ErrorMsg: "",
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

  onSubmit(): void {
    if (this.currencyForm.valid) {
      this.masterService.addCurrency(this.currencyForm.value).subscribe({
        next: (response: any) => {
          const message =
            response.description || "Currency Code Added Successfully.";
          const type = response.type === "SUCCESS" ? "success" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
          this.isSubmitting = false;
          this.sharedService.triggerRefresh();
          this.currencyForm.reset();
        },
      });
    } else {
    }
    this.masterService.viewCurrency();
  }

  checkCode(event: any): void {
    let code = event.target.value;
    if (!code) return;

    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        const location = response.find(
          (loc: any) => loc.Code.toLowerCase() === code.toLowerCase()
        );
        if (location) {
          this.currencyForm.get("Code")?.setErrors({ duplicate: true });
          this.error = "This code already exists";
        } else {
          this.currencyForm.get("Code")?.setErrors(null);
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
    this.currencyForm.reset();
  }
}
