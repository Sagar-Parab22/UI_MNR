import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EstimateCreationService } from '../../../services/estimate_creation.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EstimateTransactionDto } from '../../../models/estimation-creation/estimation_creation.interface';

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
  yearOptions :string[] = [];
  conditionCodeList: string[] = [];
  qualityCodeList: string[] = [];
  operatorCodeList: string[] = [];
  containerSizeOptions: string[] = [];
  depotSizeOptions: string[] = [];
  estimateTypeOptions: string[] = [];
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private estimateCreationService: EstimateCreationService
  ) { 
  }

  ngOnInit(): void {
    this.initForm();
    this.subscribeToConditionCode();
    this.subscribeToQualityCode();
    this.subscribeToOperationCode();
    this.subscribeToManufacturerYears();
    this.subscribeToDepotSizeOptions();
    this.subscribeToDepotSizeChanges();
    this.subscribeToEstimateType();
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

  // Map form values to EstimateTransactionDto
  private mapFormToDto(formValue: any): EstimateTransactionDto {
    return {
      OperatorId: 1,
      ContainerNo: formValue.containerNumber,
      OPSSizeType: formValue.containerIsoSize,
      SzTypeId: formValue.depotSize,
      QualityId: formValue.qualityCode,
      DamageId: formValue.conditionCode,
      PhysicalInFlw: !!formValue.inflowDate ,
      CSCPlateNo: formValue.cscPlateNumber,
      ManfMonthYr: formValue.yearOfManufacture,
      ContPayLoad: formValue.containerPayload ? Number(formValue.containerPayload) : undefined,
      ContTareWt: formValue.containerTareWeight ? Number(formValue.containerTareWeight) : undefined,
      ACEPNo: formValue.acepNumber,
      TranspName: formValue.transporterName,
      TruckNo: formValue.truckNumber,
      DriverName: formValue.driverName,
      DriverLSCNo: formValue.driverLicenceNumber,
      GeoId: 4,
      EstimateId: undefined,
      EstimateCategory: undefined,
      EstimateType: undefined,
      EIRNo: undefined,
      EstimateStatus: undefined,
      MfgDate: undefined,
      MFgCode: undefined,
      CrtBy: '4',
      RequestId: undefined,
      DepotDamageId: undefined,
      PartCode: undefined,
      ErrorMsg: undefined,
      MaxQty: undefined,
      UOMID: undefined,
      PartUOMID: undefined
    };
  }

  onSubmit(): void {
      debugger; 
      const dto = this.mapFormToDto(this.containerForm.value);
      this.estimateCreationService.saveContainer(dto).pipe(takeUntil(this.destroy$)).subscribe(data => { 
        console.log('Form submitted:', dto);
        // Here you would typically call a service to save the data
        // Then navigate to the view page
        this.router.navigate(['/view', 'new-id']); // Replace 'new-id' with actual ID from service
      });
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
  
  // Check if a field is invalid and touched
  isFieldInvalid(fieldName: string): boolean {
    if (!this.containerForm) {
      return false;
    }
    const control = this.containerForm.get(fieldName);
    return control ? control.invalid && control.touched : false;
  }

  private subscribeToDepotSizeChanges(): void {
    this.containerForm.get('depotSize')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(selectedDepotSize => {
        if (selectedDepotSize) {
          this.estimateCreationService.getISOSizeTypeByDepotSize(selectedDepotSize)
            .pipe(takeUntil(this.destroy$))
            .subscribe(data => {
              this.containerSizeOptions = data.map((item: any) => item.ISOSzType);
              this.containerForm.get('containerIsoSize')!.setValue('');
            });
        } else {
          this.containerSizeOptions = [];
          this.containerForm.get('containerIsoSize')!.setValue('');
        }
      });
  }

  private subscribeToConditionCode(): void {
    this.estimateCreationService.getConditionCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.conditionCodeList = data.map((item: any) => item.DMGCode);
    });
  }

  private subscribeToQualityCode(): void {
    this.estimateCreationService.getQualityCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.qualityCodeList = data.map((item: any) => item.Code);
    });
  }

  private subscribeToOperationCode(): void {
    this.estimateCreationService.getOperationCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.operatorCodeList = data.map((item: any) => item.OperatorCodeName.split('/')[1]);
    });
  }

  private subscribeToManufacturerYears(): void {
    this.estimateCreationService.getManufactuerYears().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.yearOptions = data.map((item: any) => item);
    });
  }

  private subscribeToDepotSizeOptions(): void {
    this.estimateCreationService.getISOSizeType().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.depotSizeOptions = data.map((item: any) => item.operatorSizeType);
    });
  }

  private subscribeToEstimateType(): void {
    this.estimateCreationService.getEstimateType().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.estimateTypeOptions = data.map((item: any) => item);
    });
  }

}
