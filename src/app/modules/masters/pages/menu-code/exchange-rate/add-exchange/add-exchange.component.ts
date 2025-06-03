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
import { dateTimeUtils } from "../../../../../../shared/service/dateTimeUtils.service";

@Component({
  selector: "app-add-exchange",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule],
  templateUrl: "./add-exchange.component.html",
  styleUrl: "./add-exchange.component.css",
})
export class AddExchangeComponent {
  showForm: boolean = true;
  exchangeForm!: FormGroup;
  masterService = inject(MastersService);
  dateTimeUtils = inject(dateTimeUtils);
  isSubmitting: boolean = false;
  codeDescription: string = "";
  defaultCurrencyCode = "INR";
  validFrom: string = "";

  constructor(private fb: FormBuilder) {}

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  ngOnInit() {
    this.exchangeForm = this.fb.group({
      Code: [""],
      Name: ["", Validators.required],
      CurrencyId: ["", Validators.required],
      ROX: ["", Validators.required],
      ValidFrom: ["", Validators.required],
      ValidUntil: ["", Validators.required],
      IsActive: [true],
      IsInvoice: [true],
      IsTariff: [true],
    });
    this.masterService.getCurrencyLists();
    this.defaultCurrencyCode = "INR";
    this.validFrom = this.dateTimeUtils.getCurrentDateTimeLocal();
  }

  onCurrencyChange(event: Event) {
    const selectedId = (event.target as HTMLSelectElement).value;
    const selectedCurrency = this.masterService.currencyLists.find(
      (c) => c.ID === Number(selectedId)
    );
    const currencyCode = selectedCurrency?.Name || "";
    this.codeDescription = `${this.defaultCurrencyCode} / ${currencyCode}`;
  }

  // getCurrentDateTimeLocal(): string {
  //   const now = new Date();
  //   const pad = (n: number) => n.toString().padStart(2, "0");

  //   const year = now.getFullYear();
  //   const month = pad(now.getMonth() + 1);
  //   const day = pad(now.getDate());
  //   const hours = pad(now.getHours());
  //   const minutes = pad(now.getMinutes());

  //   return `${year}-${month}-${day}T${hours}:${minutes}`;
  // }

  onSubmit() {}

  onReset() {
    this.exchangeForm.reset();
  }
}
