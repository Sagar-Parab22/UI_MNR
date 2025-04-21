import { Location } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-hours-contract',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './hours-contract.component.html',
  styleUrl: './hours-contract.component.css',
})
export class HoursContractComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  selectedFileName: string = '';
  form: FormGroup;
  isFileSelected: boolean = false;

  constructor(private location: Location, private fb: FormBuilder) {
    this.form = this.fb.group({
      contractValidFrom: ['', Validators.required],
      contractValidTill: ['', Validators.required],
    });
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.location.back();
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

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

  onSubmit(): void {
    if (this.form.valid) {
      console.log('Form Submitted:', this.form.value);
    } else {
      console.log('Form is invalid');
    }
  }

  // Reset form fields
  onReset(): void {
    this.form.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;

    // ✅ Clear file input value from DOM
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
