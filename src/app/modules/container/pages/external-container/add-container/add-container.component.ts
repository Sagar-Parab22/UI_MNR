import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ContainerService } from '../../../services/container.service';
import { EstimateTransactionDto } from '../../../models/estimation-creation/estimation_creation.interface';
import { Subject, takeUntil } from 'rxjs';


interface IsoSizeType {
  Id: number;
  ISOSzType: string;
  OperatorSizeType: string;
  IsRefCargo: string;
}

interface EstimateType {
  Id: number;
  Desc: string;
  Code : string;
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

interface operatorCode {
  Id: number;
  OperatorCode: string;
  OperatorCodeName: string;
}

@Component({
  selector: 'app-add-container',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-container.component.html',
  styleUrl: './add-container.component.css'
})
export class AddContainerComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

   isoSizeTypeOptions: IsoSizeType[] = [];
   estimateTypeOptions: EstimateType[] = [];
   isoSizeList: IsoSizeTypeList[] = [];
   qualityCodeList: QualityCode[] = [];
   conditionCodeList: ConditionCode[] = [];
   yearOfManufactureList: string[] = [];
   operatorCodeList: operatorCode[] = [];
 
   private containerService = inject(ContainerService);

   private filterNames : string[] = ["Estimated","Damage"];

  containerForm: FormGroup;
  estimateType: string | undefined = '';
  containerID: string | undefined = '';
  containerData: any;
  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.getEstimateType();
    this.getOperatorCode();
    this.getQualityCode();
    this.getConditionCode();
    this.getYearOfManufacture();
  }

  private initForm(): void {
    this.containerForm = this.fb.group({
      ContainerNo: [''],   // Container Number/ID
      EstimateType: [''],  // Estimate Type
      OperatorId: [''],   ///  Operator Code/Name
      OPSSizeType: [''],  // Depot Size/Type
      SzTypeId: [''],   // Container ISO Size/Type
      QualityId: [''],    //  Quality Code
      DamageId: [''],  // Condition Code
      CSCPlateNo: [''], // CSC Plate Number
      ManfMonthYr: [''],  // Year of Manufacture
      ContPayLoad: [''],  // Container Payload (kgs)
      ContTareWt: [''], // Container Tare Weight (kgs)
      TranspName: [''],   // Transporter Name
      ACEPNo: [''],  // 
      TruckNo: [''],      // Truck Number
      DriverName: [''],   // DriverName
      DriverLSCNo: [''],   // Driver's Licence Number
      GeoId: [4],        // 
      CrtBy: [''],        // Added for completeness 
      PhysicalInFlw: [''],
    });
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.router.navigate(['/container']);
  }

  /////////////////// New Code ///////////////////
  getEstimateType(): void {
    this.containerService.getEstimateType().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.estimateTypeOptions = data;
    });
  }

  getOperatorCode(): void {
    this.containerService.getOperatorCode().pipe(takeUntil(this.destroy$)).subscribe(data => {
      this.operatorCodeList = data;
    });
  }

  onOperatorCodeChange(event: Event): void {
    const selectedOperatorCode = (event.target as HTMLSelectElement).value;

    this.getIsoSizeType();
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

  onDepotSizeChange(event: Event): void {
    const selectedDepotSize = (event.target as HTMLSelectElement).value;
    const isoSizeTypeOption = this.isoSizeTypeOptions.find(option => option.Id === Number(selectedDepotSize));
    if (isoSizeTypeOption) {
      this.getIsoSizeList(isoSizeTypeOption.OperatorSizeType);
    }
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
      const filteredNames = data
      .filter(item => this.filterNames.includes(item.Name));
      debugger;
      this.qualityCodeList = filteredNames;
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

  /////////////////// New Code ///////////////////
  onEstimateTypeChange(event: Event): void {
    const selectedEstimateType = (event.target as HTMLSelectElement).value;
    
    const estimateCode = this.estimateTypeOptions.find(option => option.Id === Number(selectedEstimateType))?.Code;
    this.estimateType = estimateCode;
  }

  Submit(): void {
    debugger;
    if (this.containerForm.valid) {
      const formValue = this.containerForm.value;

      // Create the DTO with proper type conversions
      const dto: EstimateTransactionDto = {
        ...formValue,
        OperatorId: Number(formValue.OperatorId),
        EstimateType: String(this.estimateType),
        OPSSizeType: String(formValue.OPSSizeType),
        SzTypeId: String(formValue.SzTypeId),
        QualityId: String(formValue.QualityId),
        DamageId: String(formValue.DamageId),
        ContPayLoad: Number(formValue.ContPayLoad),
        ContTareWt: Number(formValue.ContTareWt),
        GeoId: Number(formValue.GeoId),
        PhysicalInFlw: String(formValue.PhysicalInFlw),
      };

      this.containerService.saveContainer(dto).subscribe({
        next: (response) => {
          console.log('Container saved successfully:', response);
          this.router.navigate(['/container/list']);
        },
        error: (error) => {
          console.error('Error saving container:', error);
        }
      });
    } else {
      this.markFormGroupTouched(this.containerForm);
    }
  }

  onCancel(): void {
    this.containerForm.reset();
    this.router.navigate(['/container']);
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.containerForm.get(fieldName);
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
