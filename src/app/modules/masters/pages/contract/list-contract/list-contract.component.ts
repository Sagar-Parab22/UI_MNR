import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-contract',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-contract.component.html',
  styleUrl: './list-contract.component.css',
})
export class ListContractComponent {
  editingIndex: number | null = null;
  maerskForm!: FormGroup;

  // Keep all original data here
  rows = [
    {
      contractCode: 'DEVC',
      operatorName: 'MAERSKLINE',
      contractType: 'Repair Code',
      validFrom: '10 Jan 25 05:30',
      validTill: '10 Jan 25 05:30',
    },
    {
      contractCode: 'TRNS',
      operatorName: 'CMA CGM',
      contractType: 'Transport',
      validFrom: '15 Jan 25 08:00',
      validTill: '15 Feb 25 08:00',
    },
    {
      contractCode: 'MAINT',
      operatorName: 'HAPAG-LLOYD',
      contractType: 'Maintenance',
      validFrom: '01 Feb 25 10:00',
      validTill: '01 Mar 25 10:00',
    },
    {
      contractCode: 'DEVC2',
      operatorName: 'MAERSKLINE',
      contractType: 'Repair Code',
      validFrom: '20 Jan 25 06:30',
      validTill: '20 Feb 25 06:30',
    },
    {
      contractCode: 'LOGI',
      operatorName: 'EVERGREEN',
      contractType: 'Logistics',
      validFrom: '05 Jan 25 09:00',
      validTill: '05 Feb 25 09:00',
    },
    {
      contractCode: 'RENTAL',
      operatorName: 'ONE',
      contractType: 'Equipment Rental',
      validFrom: '12 Jan 25 11:30',
      validTill: '12 Feb 25 11:30',
    },
  ];

  constructor(private route: Router, private fb: FormBuilder) {}

  ngOnInit(): void {
    // Initialize the form with default values and validations
    this.maerskForm = this.fb.group(
      {
        search: [''],
        contractType: ['All'],
        contractValidFrom: ['', Validators.required],
        contractValidTill: ['', Validators.required],
        recordsPerPage: [10],
      },
      { validators: this.dateTimeRangeValidator } // Apply custom validator on the entire form group
    );
  }

  // Custom validator to ensure end date is after start date
  dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = new Date(control.get('contractValidFrom')?.value);
    const endDate = new Date(control.get('contractValidTill')?.value);

    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      if (endDate <= startDate) {
        return { dateTimeRange: true };
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.maerskForm.invalid) {
      this.maerskForm.markAllAsTouched();
      return;
    }

    console.log('Form Submitted ✅');
    console.log(this.maerskForm.value);

    // You can also trigger API call or filter table data here
  }

  editRow(index: number): void {
    this.editingIndex = index;
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
    }
  }

  contractType(contract: string) {
    this.route.navigate(['/masters/contract/' + contract]);
  }
}
