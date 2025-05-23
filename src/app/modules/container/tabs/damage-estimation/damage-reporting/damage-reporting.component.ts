import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from "./add-part/add-part.component";
import { CommonModule } from "@angular/common";
import { EstimationListComponent } from "./estimation-list/estimation-list.component";
import { Subject, takeUntil } from "rxjs";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";
import {
  ComponentCodeType,
  DamageType,
  LocationCode,
  PartCodeSharedType,
  RepairItem,
  RepairType,
  ResponsibleType,
  SharedDataType,
  UOMType,
  ContainerTypeData
} from "./damage-reporting.interface";
import { DamageReportingService } from "./service/damage-reporting.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { LogClass } from "../../../../../shared/utils/logger";
import { PartCodeService, SharedService } from "./service/Estimation-DataShare.service";
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { input } from "@angular/core";
import { IndexDbServiceService } from "./service/index-db-service.service";

interface PendingEstimation {
  EstimateId: number;
  EstimateDtlID: number;
  RepairSetItemId: number;
  RepairModeCode: string;
  RepairModeCodedesc: string;
  LocationCode: string;
  CompCode: string;
  RP1: string;
  RP2: string;
  Qty: number;
  Max: string;
  Responsible: string;
  PartNo: string;
  Comments: string;
  MaterialRate: number;
  LabourHrs: number;
  MaterialValue: number;
  LabourValue: number;
  TotalValue: number;
  LabourRate: number;
  PartPrice: number;
  PartNo2: string;
  PartNo3: string;
  PartNo4: string;
  PartNo5: string;
  Length: number;
  Width: number;
  Height: number;
  PQt1: number;
  PQt2: number;
  PQt3: number;
  PQt4: number;
  PQt5: number;
  UOMID: number;
  Part1UOMID: number;
  Part2UOMID: number;
  Part3UOMID: number;
  Part4UOMID: number;
  Part5UOMID: number;
}

interface EstimatePayload {
  GeoId: number;
  EstimateId: number;
  EstimateNo: string;
  EstimateDoneBy: string;
  CSCPlateNo: string;
  ManfMonthYr: string;
  ContPayLoad: number;
  ContTareWt: number;
  ACEPNo: string;
  CompleteUpdate: boolean;
  ESTSTATUSTYPE: string;
  CrtBy: string;
  MfgId: string;
  DMCurrencyId: number;
  SiteID: number;
  MFgName: string;
  Comments: string;
  ErrorMsg: string | null;
  EstimateNoOut: string;
  PendingEstimationCompletion: PendingEstimation[];
}

export interface FormSelectionData {
  locationCodeName: string;
  repairModeCodeName: string;
  repairModeCodes: string;
  componentCodeName: string;
  damageTypeName: string;
  repairTypeName: string;
  uomName: string;
  responsibleName: string;
}

@LogClass()
@Component({
  selector: "app-damage-reporting",
  standalone: true,
  imports: [
    CommonModule,
    UploadImageComponent,
    AddPartComponent,
    EstimationListComponent,
    ReactiveFormsModule,
    SearchableDropdownComponent,
    NzIconModule
  ],
  templateUrl: "./damage-reporting.component.html",
  styleUrl: "./damage-reporting.component.css",
})
export class DamageReportingComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  containerData: ContainerTypeData;
  parts: any[] = [];
  private destroy$ = new Subject<void>();
  LocationCodeList: any[] = [];

  RepairModeCodeList: string[];
  DamageTypeList: any[] = [];
  RepairTypeList: any[] = [];
  ReponsibleList: any[] = [];
  UOMList: any[] = [];
  ComponentCodeList: any[] = [];
  RepairModeCodeDataList: any[] = [];
  receivedData: SharedDataType | null = null;
  damageForm: FormGroup;

  formSelectionData: FormSelectionData = {
    locationCodeName: '',
    repairModeCodeName: '',
    repairModeCodes: '',
    componentCodeName: '',
    damageTypeName: '',
    repairTypeName: '',
    uomName: '',
    responsibleName: ''
  };

  constructor(
    public inject: Injector,
    private damage_reporting: DamageReportingService,
    private sharedService: SharedService,
    private partCodeService: PartCodeService,
    private fb: FormBuilder,
    private indexDbService: IndexDbServiceService
  ) {
    super(inject);
    this.initForm();
  }

  private initForm() {
    this.damageForm = this.fb.group({
      LocationCode: ['', Validators.required], 
      RepairModeCodedesc: ['', Validators.required],
      CompCode: ['', Validators.required],
      RP1: ['', Validators.required],
      RP2: [0, [Validators.required, Validators.min(0)]],
      Qty: [0, [Validators.required, Validators.min(0)]],
      Max: [0, [Validators.required, Validators.min(0)]],
      Responsible: [''],
      PartNo: [''],
      Comments: [''],
      UOMID: [0],
      Length: [0],
      Width: [0],
      Height: [0],
      PQt1: [0],
      PQt2: [0],
      PQt3: [0],
      PQt4: [0],
      PQt5: [0],
      Part1UOMID: [0],
      Part2UOMID: [0],
    });
  }

  ngOnInit(): void {
    this.loadInitialData();
    this.indexDbService.getData("T_Container", "MNRKey").then((data: any) => {
      console.log(data);
      this.containerData = data;
    });
  }

  private loadInitialData() {
    this.getLocationCode();
    this.getDamageType();
    this.getRepairType();
    this.getResponsible();
    this.getUOM();
  }

  addPartComponent() {
    const newIndex = this.parts.length;
    this.parts.push({});
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  getLocationCode() {
    let siteID: number = 4;
    let LocationCode: string = "";

    this.damage_reporting
      .getLocationCode(siteID, LocationCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.LocationCodeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getLocationCode"
          );
        },
      });
  }

  getDamageType() {
    let DamageType: string = "";

    this.damage_reporting
      .getDamageType(DamageType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.DamageTypeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getDamageType"
          );
        },
      });
  }

  getRepairType() {
    let RepairTypeItem: string = "";

    this.damage_reporting
      .getRepairType(RepairTypeItem)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairTypeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getRepairType"
          );
        },
      });
  }

  getResponsible() {
    let LovType: string = "Responsible";

    this.damage_reporting
      .GetResponsible(LovType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ReponsibleList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getResponsible"
          );
        },
      });
  }

  getUOM() {
    this.damage_reporting
      .GetUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.UOMList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getUOM"
          );
        },
      });
  }

  getComponentCode(selectedItem: any) {
    if (!selectedItem) {
      this.ComponentCodeList = [];
      return;
    }

    const LocationCode = selectedItem.Name;
    if (!LocationCode) {
      this.ComponentCodeList = [];
      return;
    }

    let SiteID: number = 4;
    let ComponentCode: string = "";

    this.damage_reporting
      .GetComponentCode(SiteID, LocationCode, ComponentCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ComponentCodeList = data || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getComponentCode"
          );
          this.ComponentCodeList = [];
        },
      });
  }

  onPartDataReceived(data: any, index: number): void {
    if (data) {
      // Ensure the parts array has enough elements
      while (this.parts.length <= index) {
        this.parts.push({});
      }
      
      this.parts[index] = {
        ...this.parts[index],
        ...data
      };
      console.log('Updated parts array:', this.parts);
    }
  }


  addGridData() {
    let formData = this.formSelectionData;
    const mainFormData = this.damageForm.value;

    const gridDataSave = {
      formData,
      // mainFormData,
    }

    this.sharedService.setGridData(gridDataSave);      


  }

  Submit() {
    if (this.damageForm.value) {
      let formData = this.formSelectionData
      const mainFormData = this.damageForm.value;
      
      // Filter out empty parts and ensure we have valid data
      const partsData = this.parts
        .filter(part => part && part.PartNo)
        .map(part => ({
          PartNo: part.PartNo || '',
          Qty: part.PQt1 || 0,
          PartUOMID: part.Part1UOMID || 0
        }));

      // Ensure we have exactly 5 parts entries
      while (partsData.length < 5) {
        partsData.push({
          PartNo: '',
          Qty: 0,
          PartUOMID: 0
        });
      }

      // Create the pending estimation object
      const pendingEstimation = {
        EstimateId: this.receivedData?.EstimationID || 0,
        RepairSetItemId: this.receivedData?.EstimationID || 0,
        RepairModeCode: mainFormData?.RepairModeCodedesc || '',
        RepairModeCodedesc: mainFormData?.RepairModeCodedesc || '',
        LocationCode: mainFormData.LocationCode || '',
        CompCode: mainFormData.CompCode || '',
        RP1: mainFormData.RP1 || '',
        RP2: mainFormData.RP2?.toString() || '',
        Qty: mainFormData.Qty || 0,
        Max: mainFormData.Max?.toString() || '0',
        Responsible: mainFormData.Responsible || '',
        Comments: mainFormData.Comments || '',
        MaterialRate: 0,
        LabourHrs: 0,
        MaterialValue: 0,
        LabourValue: 0,
        TotalValue: 0,
        LabourRate: 0,
        PartPrice: 0,
        Length: mainFormData.Length || 0,
        Width: mainFormData.Width || 0,
        Height: mainFormData.Height || 0,
        UOMID: mainFormData.UOMID || 0,
        Parts: this.parts
      };

      // Create the final payload
      const finalPayload = {
          GeoId: 4,
          EstimateId: this.receivedData?.EstimationID || 0,
          EstimateNo: this.receivedData?.EstimationNo || '',
          EstimateDoneBy: this.containerData?.EstimateDoneBy || '4',
          CSCPlateNo: this.containerData?.CSCPlateNo || '',
          ManfMonthYr: this.containerData?.ManfMonthYr || '',
          ContPayLoad: this.containerData?.ContPayLoad || 0,
          ContTareWt: this.containerData?.ContTareWt || 0,
          ACEPNo: this.containerData?.ACEPNo || '',
          CompleteUpdate: 'C',
          ESTSTATUSTYPE: 'A',
          CrtBy: 'admin',
          MfgId: this.containerData?.MfgId || '',
          DMCurrencyId: 34,
          SiteID: 4,
          MFgName: this.containerData?.MFgName || '',
          Comments: mainFormData.Comments || '',
          PendingEstimationCompletion: [pendingEstimation]
      };

      // Share the data with the estimation list component
      // this.sharedService.setEstimationData(finalPayload);

      // Call the API service
      this.damage_reporting.submitEstimate(finalPayload)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            console.log('Estimate submitted successfully:', response);
          },
          error: (error) => {
            console.error('Error submitting estimate:', error);
          }
        });
    }
  }
  
  

  getRepairModeCode(selectedItem: any) {
    const LocationCode = selectedItem.Name;
    let Text: string = "";
    const isLiveRefer = "";
    let OperatorCode: number = this.receivedData?.OperatorID ?? 0;
    let EstimateId: number = this.receivedData?.EstimationID ?? 0;
    let SiteID: number = 4;

    this.damage_reporting
      .GetRepairModeCode(
        OperatorCode,
        Text,
        isLiveRefer,
        EstimateId,
        LocationCode,
        SiteID
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairModeCodeDataList = data || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getRepairModeCode"
          );
          this.RepairModeCodeDataList = [];
        },
      });
  }

  fillLocationCodeDependent(selectedItem: any) {
    this.formSelectionData.locationCodeName = selectedItem.Name;
    if (!selectedItem) {
      this.ComponentCodeList = [];
      this.RepairModeCodeDataList = [];
      return;
    }

    try {
      this.getComponentCode(selectedItem);
      this.getSharedData();
      this.getRepairModeCode(selectedItem);
    } catch (error) {
      this.logger?.error(
        "Error Occurred",
        error,
        this.constructor.name,
        "fillLocationCodeDependent"
      );
      this.ComponentCodeList = [];
      this.RepairModeCodeDataList = [];
    }
  }

  SetOnReapirModeCodeChange(selectedItem: any) {
    this.formSelectionData.repairModeCodes = selectedItem.ModeCode;
    this.formSelectionData.repairModeCodeName = selectedItem.ModeCodeDescription;

    if (!selectedItem) {
      return;
    }

    const RepairModeCode = selectedItem.ModeCodeDescription;
    if (!RepairModeCode) {
      return;
    }
    
    const data: PartCodeSharedType = {
      OperatorId: this.receivedData?.OperatorID,
      RepairModeCode: RepairModeCode,
    };
    this.partCodeService?.setData(data);
  }

  getSharedData() {
    this.sharedService.sharedData$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.receivedData = data;
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "getSharedData"
        );
      },
    });
  }

  fillComponentCodeDependent(selectedItem: any) {
    this.formSelectionData.componentCodeName = selectedItem.Name;
  }

  fillDamageTypeDependent(selectedItem: any) {
    this.formSelectionData.damageTypeName = selectedItem.LongName;
  }

  fillRepairTypeDependent(selectedItem: any) {
    this.formSelectionData.repairTypeName = selectedItem.LongName;
  }

  fillUOMDependent(selectedItem: any) {
    this.formSelectionData.uomName = selectedItem.Code;
  }

  fillResponsibleDependent(selectedItem: any) {
    this.formSelectionData.responsibleName = selectedItem.Desc;
  }

  // onSubmit() {
  //   if (this.damageForm.valid) {
  //     const formValue = this.damageForm.value;
      
  //     // Create the pending estimation object
  //     const pendingEstimation: PendingEstimation = {
  //       EstimateId: this.receivedData?.EstimationID || 0,
  //       EstimateDtlID: 0, // This should be generated or provided
  //       RepairSetItemId:  this.receivedData?.EstimationID || 0, // This should be generated or provided
  //       RepairModeCode: formValue.repairModeCode?.Id || '',
  //       RepairModeCodedesc: formValue.repairModeCode?.ModeCodeDescription || '',
  //       LocationCode: formValue.locationCode?.Name || '',
  //       CompCode: formValue.compCode?.Name || '',
  //       RP1: formValue.repairType?.LongName || '',
  //       RP2: '', // Additional repair type if needed
  //       Qty: formValue.materialQty || 0,
  //       Max: formValue.maxQty?.toString() || '0',
  //       Responsible: formValue.responsible?.Code || '',
  //       PartNo: '', // This should come from parts component
  //       Comments: formValue.comments || '',
  //       MaterialRate: 0, // These values should be calculated
  //       LabourHrs: 0,
  //       MaterialValue: 0,
  //       LabourValue: 0,
  //       TotalValue: 0,
  //       LabourRate: 0,
  //       PartPrice: 0,
  //       PartNo2: '',
  //       PartNo3: '',
  //       PartNo4: '',
  //       PartNo5: '',
  //       Length: formValue.length || 0,
  //       Width: formValue.width || 0,
  //       Height: formValue.height || 0,
  //       PQt1: 0,
  //       PQt2: 0,
  //       PQt3: 0,
  //       PQt4: 0,
  //       PQt5: 0,
  //       UOMID: formValue.uom?.ID || 0,
  //       Part1UOMID: 0,
  //       Part2UOMID: 0,
  //       Part3UOMID: 0,
  //       Part4UOMID: 0,
  //       Part5UOMID: 0
  //     };

  //     // Create the complete payload
  //     const payload: EstimatePayload = {
  //       GeoId: 1, // This should come from configuration or user context
  //       EstimateId: this.receivedData?.EstimationID || 0,
  //       EstimateNo: this.receivedData?.EstimationNo || '',
  //       EstimateDoneBy: this.receivedData?.EstimateDoneBy || '',
  //       CSCPlateNo: this.receivedData?.CSCPlateNo || '',
  //       ManfMonthYr: this.receivedData?.ManfMonthYr || '',
  //       ContPayLoad: this.receivedData?.ContPayLoad || 0,
  //       ContTareWt: this.receivedData?.ContTareWt || 0,
  //       ACEPNo: this.receivedData?.ACEPNo || '',
  //       CompleteUpdate: true,
  //       ESTSTATUSTYPE: 'FINAL',
  //       CrtBy: 'admin', // This should come from user context
  //       MfgId: this.receivedData?.MfgId || '',
  //       DMCurrencyId: 2, // This should come from configuration
  //       SiteID: 4, // This should come from configuration
  //       MFgName: this.receivedData?.MFgName || '',
  //       Comments: formValue.comments || '',
  //       ErrorMsg: null,
  //       EstimateNoOut: this.receivedData?.EstimationNo ? `${this.receivedData.EstimationNo}-OUT` : '',
  //       PendingEstimationCompletion: [pendingEstimation]
  //     };

  //     console.log('Form submitted with payload:', payload);
  //     // Here you would typically call your service to submit the data
  //     // this.damage_reporting.submitEstimate(payload).subscribe(...)
  //   }
  // }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
