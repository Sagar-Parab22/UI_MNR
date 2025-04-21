import { CommonModule, Location } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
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
  form: FormGroup;
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  selectedFileName: string = '';
  isFileSelected: boolean = false;

  constructor(private fb: FormBuilder, private location: Location) {}

  // Initialize the form with validations
  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.form = this.fb.group({
      contractCode: ['', Validators.required],
      contractName: ['', Validators.required],
      operatorCode: ['', Validators.required],
      contractValidFrom: ['', Validators.required],
      contractValidTill: ['', Validators.required],
    });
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
    event.preventDefault(); // Prevents default anchor navigation
    this.location.back();
  }

  // Reset the form
  onReset(): void {
    this.form.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;

    // ✅ Clear file input value from DOM
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  // Submit form
  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form valid, submitting:', this.form.value);
      // Process form submission logic here
    } else {
      this.markFormGroupTouched(this.form); // Mark all controls as touched to show validation errors
    }
  }

  // Helper function to mark all form controls as touched
  markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control); // Recursively mark child form groups
      }
    });
  }
}
