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
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  selectedFileName: string = '';
  form: FormGroup;
  isFileSelected: boolean = false;

  constructor(private fb: FormBuilder, private location: Location) {}

  ngOnInit(): void {
    this.initForm();
  }
  initForm(): void {
    this.form = this.fb.group(
      {
        contractCode: ['', Validators.required],
        contractName: ['', Validators.required],
        operatorCode: ['', Validators.required],
        contractValidFrom: ['', Validators.required],
        contractValidTill: ['', Validators.required],
      },
      {
        validators: this.dateTimeRangeValidator,
      }
    );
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

  // Trigger file input click
  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  // Handle file input change event
  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      this.isFileSelected = true;
    } else {
      this.selectedFileName = '';
      this.isFileSelected = false;
    }
  }

  // Go back to the previous page
  goBack(event: Event) {
    event.preventDefault();
    this.location.back();
  }

  // Reset the form
  onReset(): void {
    this.form.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;

    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // Submit form
  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form Submitted:', this.form.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
