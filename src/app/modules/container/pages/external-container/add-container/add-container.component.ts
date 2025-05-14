import { CommonModule, Location } from '@angular/common';
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EstimateCreationService } from '../../../services/estimate_creation.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { EstimateTransactionDto } from '../../../models/estimation-creation/estimation_creation.interface';
import { ContainerService } from '../../../services/container.service';

interface IsoSizeType {
  Id: number;
  ISOSzType: string;
  OperatorSizeType: string;
  IsRefCargo: string;
}

interface EstimateType {
  Id: number;
  Desc: string;
}

interface IsoSizeTypeList {
  Id: number;
  ISOSzType: string;
  OperatorSizeType: string;
  IsRefCargo: string;
}

interface QualityCode {
  ID: number;
  Name: string;
  Code: string;
}

interface ConditionCode {
  DMDamageId: number;
  DMGCode: string;
  DamageCode: string;
}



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
  // conditionCodeList: string[] = [];
  // qualityCodeList: string[] = [];
  operatorCodeList: string[] = [];
  containerSizeOptions: string[] = [];
  depotSizeOptions: string[] = [];
  private destroy$ = new Subject<void>();

  /////////////////// New Code ///////////////////
  isoSizeTypeOptions: IsoSizeType[] = [];
  estimateTypeOptions: EstimateType[] = [];
  isoSizeList: IsoSizeTypeList[] = [];
  qualityCodeList: QualityCode[] = [];
  conditionCodeList: ConditionCode[] = [];
  yearOfManufactureList: string[] = [];

  private containerService = inject(ContainerService);
  /////////////////// New Code ///////////////////

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private estimateCreationService: EstimateCreationService
  ) { 
  }

  ngOnInit(): void {
    this.initForm();
    this.subscribeToOperationCode();
    this.subscribeToManufacturerYears();
    this.subscribeToDepotSizeOptions();

    /////////////////// New Code ///////////////////
    // this.getIsoSizeType();
    this.getQualityCode();
    this.getConditionCode();
    this.getYearOfManufacture();
    this.getEstimateType();
    /////////////////// New Code ///////////////////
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
      estimateType: ['', Validators.required],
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

  //////////////////////// New Code ////////////////////////

  onOperatorCodeChange(event: Event): void {
    const selectedOperatorCode = (event.target as HTMLSelectElement).value;

    this.getIsoSizeType();
  }

  onDepotSizeChange(event: Event): void {
    const selectedDepotSize = (event.target as HTMLSelectElement).value;
    const isoSizeTypeOption = this.isoSizeTypeOptions.find(option => option.Id === Number(selectedDepotSize));
    if (isoSizeTypeOption) {
      this.getIsoSizeList(isoSizeTypeOption.OperatorSizeType);
    }
  }

  getIsoSizeType(): void {
    this.containerService.getIsoSizeType()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: IsoSizeType[]) => {
          this.isoSizeTypeOptions = data;
        },
        error: (error) => {
          console.error('Error fetching ISO Size Type:', error);
        }
      });
  }

  getEstimateType(): void {
    this.containerService.getEstimateType().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.estimateTypeOptions = data;
    });
  }

  getIsoSizeList(estimateType: string): void {
    this.containerService.getIsoSizeList(estimateType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          this.isoSizeList = data;
        },
        error: (error) => {
          console.error('Error fetching ISO Size List:', error);
        }
      });
  }

  getQualityCode(): void {
    this.containerService.getQualityCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.qualityCodeList = data;
    });
  }

  getConditionCode(): void {
    this.containerService.getConditionCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.conditionCodeList = data;
    });
  }
  
  getYearOfManufacture(): void {
    this.containerService.getManufacturerYears().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.yearOfManufactureList = data;
    });
  }
}
