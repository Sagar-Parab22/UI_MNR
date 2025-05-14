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
  contractCodeList: any[] = [];
  operatorCodeList: any[] = [];
  PartsContractData: any[] = [];

  private readonly masterService = inject(MastersService);
  private readonly fb = inject(FormBuilder);
  private readonly location = inject(Location);

  ngOnInit(): void {
    this.initForm();
    this.getContractCodeList();
  }

  private initForm(): void {
    this.partForm = this.fb.group(
      {
        ContractCode: ['', [Validators.required]],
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

  cancel(): void {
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


  
  getContractCodeList(): void {
    this.masterService.getContractCodeListById().subscribe((response) => {
      console.log(response);
      this.contractCodeList = response;
    });
  }

  getContractData(): void {
    this.masterService.getContractCodeList().subscribe((response) => {
      console.log(response);
      this.PartsContractData = response;
      this.partForm.patchValue({ ContractName: this.PartsContractData[0].Name });
    });
  }

  onSubmit(): void {
    if (this.partForm.valid && this.fileUploaded) {
      this.isSubmitting = true;
      this.errorMessage = null;

      // const formData = {
      //   objPartContract: {
      //     ContractCode: this.partForm.get('ContractCode')?.value?.trim(),
      //     ContractName: this.partForm.get('ContractName')?.value?.trim(),
      //     OperatorId: this.partForm.get('OperatorId')?.value,
      //     ValidFrom: this.partForm.get('ValidFrom')?.value,
      //     ValidUntil: this.partForm.get('ValidUntil')?.value,
      //     ContractCodeId: this.partForm.get('ContractCodeId')?.value,
      //     SiteID: this.partForm.get('SiteID')?.value,
      //     CrtByTokenID: this.partForm.get('CrtByTokenID')?.value
      //   }
      // };
      this.masterService.addPartsContract(this.partForm.value, this.fileUploaded)
        .pipe(
          finalize(() => this.isSubmitting = false)
        )
        .subscribe({
          next: (response) => {
            console.log('Parts contract added successfully:', response);
            this.onReset();
            this.location.back();
          },
          error: (error) => {
            console.error('Error adding parts contract:', error);
            if (error.error?.errors) {
              const errorMessages = Object.entries(error.error.errors)
                .map(([field, messages]) => {
                  const fieldName = field.replace('objPartContract.', '');
                  return `${fieldName}: ${(messages as string[]).join(', ')}`;
                })
                .join('\n');
              this.errorMessage = errorMessages;
            } else {
              this.errorMessage = 'Failed to add parts contract. Please try again.';
            }
          }
        });
    } else {
      this.markFormGroupTouched(this.partForm);
      if (!this.fileUploaded) {
        this.errorMessage = 'Please select a file';
      }
      // Add validation error messages
      const contractCode = this.partForm.get('ContractCode');
      const contractName = this.partForm.get('ContractName');
      
      if (contractCode?.errors?.['required']) {
        this.errorMessage = 'Contract Code is required';
      } else if (contractCode?.errors?.['minlength']) {
        this.errorMessage = 'Contract Code must be at least 3 characters';
      } else if (contractName?.errors?.['required']) {
        this.errorMessage = 'Contract Name is required';
      } else if (contractName?.errors?.['minlength']) {
        this.errorMessage = 'Contract Name must be at least 3 characters';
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
