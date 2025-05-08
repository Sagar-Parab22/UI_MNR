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

@Component({
  selector: 'app-add-currency',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './add-currency.component.html',
  styleUrl: './add-currency.component.css',
})
export class AddCurrencyComponent {
  showForm: boolean = true;
  currencyForm: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);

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

  onReset(): void {
    this.currencyForm.reset();
  }
}
