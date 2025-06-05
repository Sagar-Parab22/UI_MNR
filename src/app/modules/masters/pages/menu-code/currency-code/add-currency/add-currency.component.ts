import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MastersService } from '../../../../services/masters.service';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';
import { UppercaseDirective } from '../../../../../../shared/directives/uppercase.directive';

@Component({
  selector: 'app-add-currency',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule, UppercaseDirective],
  templateUrl: './add-currency.component.html',
  styleUrl: './add-currency.component.css',
})
export class AddCurrencyComponent {
  showForm: boolean = true;
  currencyForm: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  error: string | null = null;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.currencyForm = this.fb.group({
      Code: ['', Validators.required],
      Name: ['', Validators.required],
      LongName: [''],
      IsInvoice: [true],
      IsTariff: [true],
      IsActive: [true],
      CrtByTokenID: [Number(sessionStorage.getItem('userTokenID'))],
      MdByTokenID: [null],
      MdDate: [null],
      SiteID: [4],
      ErrorMsg:""
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.currencyForm.valid) {
      this.masterService.addCurrency(this.currencyForm.value).subscribe({
        next: (response) => {
          console.log('Currency added successfully:', response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.currencyForm.reset();
          this.sharedService.setSuccessMessage('Currency Code added successfully.');
        },
      });
    } else {
      console.log('Form is invalid');
    }
    this.masterService.viewCurrency();
  }

  checkCode(event: any): void {
    let code = event.target.value;
    if (!code) return;

    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        const location = response.find((loc: any) => loc.Code.toLowerCase() === code.toLowerCase());
        if (location) {
          this.currencyForm.get('Code')?.setErrors({ duplicate: true });
          this.error = 'This code already exists';
        } else {
          this.currencyForm.get('Code')?.setErrors(null);
          this.error = null;
        }
      },
      error: (err) => {
        console.error('Error checking code:', err);
        this.error = 'Error checking code availability';
      }
    });
  }

  onReset(): void {
    this.currencyForm.reset();
  }
}
