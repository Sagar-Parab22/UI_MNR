import { CommonModule, Location } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-repair-contract',
  standalone: true,
  imports: [NzIconModule, CommonModule, ReactiveFormsModule],
  templateUrl: './repair-contract.component.html',
  styleUrl: './repair-contract.component.css',
})
export class RepairContractComponent {


  maerskForm: FormGroup;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  selectedFileName: string = '';
  constructor(private fb: FormBuilder, private location: Location) { }

  goBack(event: Event) {
    event.preventDefault(); // ⛔ Prevents default anchor navigation
    this.location.back();
  }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.maerskForm = this.fb.group(
      {
        contractValidFrom: ['', Validators.required],
        contractValidTill: ['', Validators.required],
      },
      {
        validators: this.dateTimeRangeValidator,
      }
    );
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
    }
  }

  // Custom validator to ensure end date is after start date
  dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = new Date(control.get('contractValidFrom')?.value);
    const endDate = new Date(control.get('contractValidTill')?.value);

    // Only validate if both dates are valid
    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      // Check if end date is after start date
      if (endDate <= startDate) {
        return { dateTimeRange: true };
      }
    }
    return null;
  }

  onSubmit(): void {
    debugger;
    if (this.maerskForm.valid) {
      // Process form submission
      console.log('Form valid, submitting:', this.maerskForm.value);
      // Add your submission logic here
    } else {
      this.markFormGroupTouched(this.maerskForm);
    }
  }

  // Helper to mark all controls as touched
  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
