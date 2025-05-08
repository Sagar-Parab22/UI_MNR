import { CommonModule, Location } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-container',
  standalone: true,
  imports: [CommonModule,
    ReactiveFormsModule,],
  templateUrl: './add-container.component.html',
  styleUrl: './add-container.component.css'
})
export class AddContainerComponent {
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

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) { }

  

  ngOnInit(): void {
    this.initForm();
  }

  // "BatchId": 101,
  // "BatchStatus": "Processed",
  // "CompCodeID": 2001,
  // "ContainerNo": "CONT1234567",
  // "CrtDate": "2025-04-30T10:15:00",
  // "CrtBy": "admin_user",
  // "DamageId": 5,
  // "DepotDamageId": 12,
  // "DepotEIRNo": 3456,
  // "EstimateType": "Preliminary",
  // "IsRefCargo": true,
  // "SysDate": "2025-05-01T14:30:00",
  // "QualityCode": "Q123",
  // "PhysicalInFlw": "YES",
  // "QualityId": 3,
  // "SzTypeId": 7,
  // "MfgId": "999",
  // "ACEPNo": "ACEP-2025-001",
  // "MFgName": "MAERSK",
  // "Comments": "Unit requires cleaning and painting.",
  // "ErrorMsg": "No errors detected.",
  // "CSCPlateNo": "CSC123456",
  // "EstimateNo": "EST-2025-0001",
  // "ManfMonthYr": "04/2020",
  // "Estimatedtls": "Some detail reference or serialized object",
  // "EstimateNoOut": "EST-2025-OUT-0001",
  // "ESTSTATUSTYPE": "DRAFT",
  // "EstimateDoneBy": "JohnDoe",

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
