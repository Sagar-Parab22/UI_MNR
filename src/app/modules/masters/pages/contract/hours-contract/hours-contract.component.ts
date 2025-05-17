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
import { MastersService } from '../../../services/masters.service';

@Component({
  selector: 'app-hours-contract',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hours-contract.component.html',
  styleUrl: './hours-contract.component.css',
})
export class HoursContractComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  selectedFileName: string = '';
  hourForm: FormGroup;
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  masterService = inject(MastersService);

  constructor(private location: Location, private fb: FormBuilder) {}

  contractCodeList: any[] = [];

  ngOnInit(): void {
    this.initForm();
    this.getContractCodeList();
  }

  initForm(): void {
    this.hourForm = this.fb.group(
      {
        ContractCode: ['', Validators.required],
        ContractName: ['', Validators.required],
        OperatorId: ['1', Validators.required],
        ValidFrom: ['', Validators.required],
        ValidUntil: ['', Validators.required],
        ContractCodeId: ['1'],
        SiteID: ['4'],
        CrtByTokenID: [Number('1234')],
        files: ['']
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

  goBack(event: Event): void {
    event.preventDefault();
    this.location.back();
  }

  getContractCodeList(): void {
    this.masterService.getContractCodeListById().subscribe((response) => {
      console.log(response);
      this.contractCodeList = response;
    });
  }

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  back(): void {
    this.location.back();
  }

  cancel(): void {
    this.hourForm.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      this.fileUploaded=input.files[0]
      this.isFileSelected = true;
    } else {
      this.selectedFileName = '';
      this.isFileSelected = false;
    }
  }

  onSubmit(): void {
    if (this.hourForm.valid) {
      this.masterService.addHourContract(this.hourForm.value,this.fileUploaded).subscribe({
        next: (res) => {
          console.log(res);
          this.location.back();    
        },
        error: (err) => {
          console.log(err);
        },
      });
      console.log('Form Submitted:', this.hourForm.value);
    } else {
      console.log('Form is invalid');
    }
  }

  // Reset form fields
  onReset(): void {
    this.hourForm.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;

    // ✅ Clear file input value from DOM
    if (this.fileInput && this.fileInput.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }
}
