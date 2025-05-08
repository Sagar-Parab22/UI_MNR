import { CommonModule, Location } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MastersService } from '../../../services/masters.service';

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
  fileUploaded: File | null = null;
  masterService = inject(MastersService);

  constructor(private fb: FormBuilder, private location: Location) {}

  ngOnInit(): void {
    this.initForm();
  }
  initForm(): void {
    this.form = this.fb.group(
      {
        ContractCode: ['', Validators.required],
        ContractName: ['', Validators.required],
        OperatorId: ['', Validators.required],
        ValidFrom: ['', Validators.required],
        ValidUntil: ['', Validators.required],
        SiteID: ['4'],
        CrtByTokenID: [Number('4')],
        file: ['']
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
      this.fileUploaded=input.files[0]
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
      this.masterService.addRepairContract(this.form.value,this.fileUploaded).subscribe({
        next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        },
      });
      console.log('Form Submitted:', this.form.value);
    } else {
      console.log('Form is invalid');
    }
  }
}
