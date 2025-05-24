import { CommonModule } from '@angular/common';
import { Component, Injector, OnDestroy, OnInit } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { LoggerHolderMixin } from '../../../../../../shared/mixins/Logger.mixin';
import { Subject, takeUntil } from 'rxjs';
import { IndexDbServiceService } from '../service/index-db-service.service';
import { SharedService, EstimationData, GridData } from '../service/Estimation-DataShare.service';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, AbstractControl } from '@angular/forms';

interface ContainerData {
  ID: number;
  ContainerNo: string;
  Code: string;
  ISOSzType: string;
  EstimateNo: string;
  ModeCode?: string;
  ModeDescription?: string;
  LocationCode?: string;
  CompCode?: string;
  RP1?: string;
  RP2?: string;
  Length?: number;
  Width?: number;
  Height?: number;
  Qty?: number;
  Max?: number;
  PartNo1?: string;
  PartNo2?: string;
  PartNo3?: string;
  PartNo4?: string;
  PartNo5?: string;
  Responsible?: string;
  MaterialRate?: number;
  LabourHrs?: number;
  MaterialCharges?: number;
  LabourCharges?: number;
  TotalCharges?: number;
}

@Component({
  selector: 'app-estimation-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './estimation-list.component.html',
  styleUrl: './estimation-list.component.css',
})
export class EstimationListComponent extends LoggerHolderMixin(class{constructor(public injector : Injector){}}) implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  estimationList: EstimationData[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';
  estimateForm: FormGroup;

  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private fb: FormBuilder
  ) {
    super(inject);
  }

  // ngOnInit(): void {
  //   this.subscribeToEstimationData();
  // }

  // private subscribeToEstimationData(): void {
  //   debugger;
  //   this.sharedService.estimationData$
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe({
  //       next: (data) => {
  //         if (data) {
  //           this.estimationList = [data];
  //           console.log('Received estimation data:', this.estimationList);
  //         }
  //       },
  //       error: (error) => {
  //         this.logger?.error(
  //           "Error receiving estimation data",
  //           error,
  //           this.constructor.name,
  //           "subscribeToEstimationData"
  //         );
  //         this.errorMessage = 'Failed to load estimation data';
  //       }
  //     });
  // }



  // new code ////
  ngOnInit() {
    this.estimateForm = this.fb.group({
      ACEPNo: [''],
      CSCPlateNo: [''],
      Comments: [''],
      CompleteUpdate: [''],
      ContPayLoad: [0],
      ContTareWt: [0],
      CrtBy: [''],
      DMCurrencyId: [0],
      ESTSTATUSTYPE: [''],
      EstimateDoneBy: [''],
      EstimateId: [0],
      EstimateNo: [''],
      GeoId: [0],
      MFgName: [''],
      ManfMonthYr: [''],
      MfgId: [0],
      PendingEstimationCompletion: this.fb.array([]),
    });

    // this.sharedService.estimationData$
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe(data => {
    //     if (data) {
    //       this.setFormData(data);
    //     }
    //   });
    this.sharedService.gridData$.pipe(takeUntil(this.destroy$)).subscribe(data => {
      if (data) {
        this.setFormData(data);
      }
    });
  }

  setFormData(data: GridData) {
    if (!data?.formData) return;
    
    const formData = data.formData;
    const pendingItems = this.estimateForm.get('PendingEstimationCompletion') as FormArray;
    
    // Clear existing items
    while (pendingItems.length) {
      pendingItems.removeAt(0);
    }

    // Add new item
    const newItem = this.fb.group({
      EstimateId: [0],
      EstimateDtlID: [0],
      RepairSetItemId: [0],
      RepairModeCode: [formData.repairModeCodes],
      RepairModeCodedesc: [formData.repairModeCodeName],
      LocationCode: [formData.locationCodeName],
      CompCode: [formData.componentCodeName],
      RP1: [formData.damageTypeName],
      RP2: [formData.repairTypeName],
      Comments: [''],
      Height: [0],
      LabourHrs: [0],
      LabourRate: [0],
      LabourValue: [0],
      MaterialRate: [0],
      MaterialValue: [0],
      TotalValue: [0],
      Parts: this.fb.array([])
    });

    pendingItems.push(newItem);
  }

  get pendingItems(): FormArray {
    return this.estimateForm.get('PendingEstimationCompletion') as FormArray;
  }

  getPartsArray(item: AbstractControl): FormArray {
    return item.get('Parts') as FormArray;
  }

  removeRow(index: number) {
    const pendingItems = this.estimateForm.get('PendingEstimationCompletion') as FormArray;
    pendingItems.removeAt(index);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
