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
import { finalize } from 'rxjs/operators';

interface ContractCode {
  contractCode: string;
  contractName: string;
}

interface PartsContract {
  ContractCode: string;
  ContractName: string;
  OperatorId: string;
  ValidFrom: string;
  ValidUntil: string;
  ContractCodeId: string;
  SiteID: string;
  CrtByTokenID: number;
  files?: File;
}

@Component({
  selector: 'app-parts-contract',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './parts-contract.component.html',
  styleUrl: './parts-contract.component.css',
})
export class PartsContractComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  partForm: FormGroup;
  selectedFileName: string = '';
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  isSubmitting: boolean = false;
  errorMessage: string | null = null;

  contractCodeList: ContractCode[] = [
    {
      contractCode: 'AUD1',
      contractName: 'Contract 1',
    },
    {
      contractCode: 'AUD2',
      contractName: 'Contract 2',
    },
    {
      contractCode: 'AUD3',
      contractName: 'Contract 3',
    },
  ];

  private readonly masterService = inject(MastersService);
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);

  ngOnInit(): void {
    this.initForm();
  }

  private initForm(): void {
    this.partForm = this.fb.group(
      {
        ContractCode: ['', [Validators.required, Validators.minLength(3)]],
        ContractName: ['', [Validators.required, Validators.minLength(3)]],
        OperatorId: ['1', Validators.required],
        ValidFrom: ['', Validators.required],
        ValidUntil: ['', Validators.required],
        ContractCodeId: ['1'],
        SiteID: ['4'],
        CrtByTokenID: [1234],
        files: ['']
      },
      {
        validators: this.dateTimeRangeValidator,
      }
    );

  }

  private dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = control.get('ValidFrom')?.value;
    const endDate = control.get('ValidUntil')?.value;

    if (!startDate || !endDate) return null;

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (!isNaN(start.getTime()) && !isNaN(end.getTime()) && end <= start) {
      return { dateTimeRange: true };
    }
    return null;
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
    if (input.files?.length) {
      const file = input.files[0];
      this.selectedFileName = file.name;
      this.isFileSelected = true;
      this.fileUploaded = file;
      this.partForm.patchValue({ files: file.name });
    } else {
      this.resetFileInput();
    }
  }

  private resetFileInput(): void {
    this.selectedFileName = '';
    this.isFileSelected = false;
    this.fileUploaded = null;
    this.partForm.patchValue({ files: '' });
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = '';
    }
  }

  onSubmit(): void {
    if (this.partForm.valid && this.fileUploaded) {
      this.isSubmitting = true;
      this.errorMessage = null;

      // Get form values
      const formValues = this.partForm.value;
      console.log('Form Values:', formValues);

      // Create the payload matching backend expectations
      const payload = {
        objPartContract: {
          ContractCode: formValues.ContractCode || '',
          ContractName: formValues.ContractName || '',
          OperatorId: formValues.OperatorId || '',
          ValidFrom: formValues.ValidFrom || '',
          ValidUntil: formValues.ValidUntil || '',
          ContractCodeId: formValues.ContractCodeId || '',
          SiteID: formValues.SiteID || '',
          CrtByTokenID: Number(formValues.CrtByTokenID) || 0
        }
      };

      // Log the complete payload
      console.log('Complete Payload:', payload);

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('objPartContract', JSON.stringify(payload.objPartContract));
      formData.append('files', this.fileUploaded);

      this.masterService.addPartsContract(formData, this.fileUploaded)
        .pipe(
          finalize(() => this.isSubmitting = false)
        )
        .subscribe({
          next: (response) => {
            console.log('Parts contract added successfully:', response);
            this.onReset();
            // TODO: Add success notification
          },
          error: (error) => {
            console.error('Error adding parts contract:', error);
            if (error.error?.errors) {
              // Format validation errors
              const errorMessages = Object.entries(error.error.errors)
                .map(([field, messages]) => `${field}: ${(messages as string[]).join(', ')}`)
                .join('\n');
              this.errorMessage = errorMessages;
            } else {
              this.errorMessage = 'Failed to add parts contract. Please try again.';
            }
            // TODO: Add error notification
          }
        });
    } else {
      this.markFormGroupTouched(this.partForm);
      if (!this.fileUploaded) {
        this.errorMessage = 'Please select a file';
      }
    }
  }

  onReset(): void {
    this.partForm.reset({
      OperatorId: '1',
      ContractCodeId: '1',
      SiteID: '4',
      CrtByTokenID: 1234
    });
    this.resetFileInput();
    this.errorMessage = null;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
