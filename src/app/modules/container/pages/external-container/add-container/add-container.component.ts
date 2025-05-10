import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EstimateCreationService } from '../../../services/estimate_creation.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-add-container',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,],
  templateUrl: './add-container.component.html',
  styleUrl: './add-container.component.css'
})
export class AddContainerComponent implements OnInit, OnDestroy {
  containerForm!: FormGroup; // Using the definite assignment assertion
  
  // Options for select elements
  operatorOptions = ['Maersk', 'MSC', 'CMA CGM', 'COSCO', 'Hapag-Lloyd'];
  containerSizeOptions = ['20GP', '40GP', '40HC', '45HC', '20RF', '40RF'];
  depotSizeOptions = ['20', '40', '45'];
  qualityCodeOptions = ['A', 'B', 'C', 'D'];
  conditionCodeOptions = ['New', 'Used', 'Damaged'];
  yearOptions = this.generateYearOptions();
  payloadOptions = ['18000', '20000', '26000', '28000', '30480'];
  transporterOptions = ['ABC Logistics', 'XYZ Transport', 'Fast Freight', 'Global Carriers'];
  truckOptions = ['TRK001', 'TRK002', 'TRK003', 'TRK004', 'TRK005'];

  conditionCodeList: string[] = [];
  qualityCodeList: string[] = [];
  operatorCodeList: string[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private estimateCreationService: EstimateCreationService
  ) { 
  }

  ngOnInit(): void {
    this.initForm();
    this.estimateCreationService.getConditionCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.conditionCodeList = data.map((item: any) => item.DMGCode);
    });
    this.estimateCreationService.getQualityCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.qualityCodeList = data.map((item: any) => item.Code);
    });
    this.estimateCreationService.getOperationCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.operatorCodeList = data.map((item: any) => item.OperatorCodeName.split('/')[1]);
    });
    this.estimateCreationService.getISOContainerSize().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.containerSizeOptions = data.map((item: any) => item.ISOSzType);
    });
    
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private initForm(): void {
    this.containerForm = this.fb.group({
      operatorCode: ['', Validators.required],
      containerNumber: ['', [Validators.required, Validators.pattern(/^[A-Z]{4}\d{7}$/)]],
      containerIsoSize: ['', Validators.required],
      depotSize: ['', Validators.required],
      qualityCode: ['', Validators.required],
      conditionCode: ['', Validators.required],
      inflowDate: ['', Validators.required],
      // cscPlateNumber: ['', Validators.pattern(/^[A-Z0-9-]+$/)],
      cscPlateNumber: [''],
      yearOfManufacture: ['', Validators.required],
      containerPayload: ['', Validators.required],
      // containerTareWeight: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      containerTareWeight: [''],
      // acepNumber: ['', Validators.pattern(/^[A-Z0-9-]+$/)],
      acepNumber: [''],
      transporterName: ['', Validators.required],
      truckNumber: ['', Validators.required],
      driverName: ['', Validators.required],
      driverLicenceNumber: [''],
      // driverContactNumber: ['', [Validators.required, Validators.pattern(/^\+?[0-9]{10,15}$/)]]
      driverContactNumber: ['']
    });
  }

  goBack(event: Event) {
    event.preventDefault(); // ⛔ Prevents default anchor navigation
  }

  onSubmit(): void {
    if (this.containerForm.valid) {
      console.log('Form submitted:', this.containerForm.value);
      // Here you would typically call a service to save the data
      // Then navigate to the view page
      this.router.navigate(['/view', 'new-id']); // Replace 'new-id' with actual ID from service
    } else {
      this.markFormGroupTouched(this.containerForm);
    }
  }

  onCancel(): void {
    // Reset form or navigate away
    this.containerForm.reset();
    // Optionally navigate back or to a list view
    // this.router.navigate(['/containers']);
  }

  // Helper method to mark all controls as touched to trigger validation
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }

  // Generate years for dropdown (e.g., last 20 years)
  private generateYearOptions(): string[] {
    const currentYear = new Date().getFullYear();
    const years: string[] = [];
    for (let i = 0; i < 20; i++) {
      years.push((currentYear - i).toString());
    }
    return years;
  }

  // Check if a field is invalid and touched
  isFieldInvalid(fieldName: string): boolean {
    if (!this.containerForm) {
      return false;
    }
    const control = this.containerForm.get(fieldName);
    return control ? control.invalid && control.touched : false;
  }

}
