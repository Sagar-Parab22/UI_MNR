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
import { PartCodeService, SharedService } from "./service/Estimation-DataShare.service";
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { input } from "@angular/core";
import { IndexDbServiceService } from "./service/index-db-service.service";
import { Router, ActivatedRoute } from "@angular/router";
import { ContainerService } from "../../../services/container.service";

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
  LabourCharges: number;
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
  RepairSetItemId: string;
  componentCodeName: string;
  compCode: string;
  damageTypeName: string;
  damageTypeCode: string;
  repairTypeName: string;
  repairTypeCode: string;
  uomName: string;
  responsibleName: string;
  responsibleCode: string;
  estimateDoneById: string;
  length: number;
  width: number;
  height: number;
  qty: number;
  maxQty: number;
  partNumberName1: string;
  partNumberName2: string;
  partNumberName3: string;
  partNumberName4: string;
  partNumberName5: string;
  materialRate: number;
  labourHrs: number;
  labourRate: number;
  LabourCharges: number;
  materialValue: number;
  labourValue: number;
  totalValue: number;
}

export interface Part {
  PartUOMID: string;
  Qty: number;
  partNo: number;
  partNo1: number;
  partNo2: number;
  partNo3: number;
  partNo4: number;
  partNo5: number;
  MaxQty: number;
}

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

  implements OnDestroy, OnInit {
  containerData: ContainerTypeData;
  estimationCompletionData: any[] = [];
  parts: Part[] = [];
  private destroy$ = new Subject<void>();
  LocationCodeList: any[] = [];
  estimateForm: FormGroup;
  estimateDoneById: any;

  RepairModeCodeList: string[];
  DamageTypeList: any[] = [];
  RepairTypeList: any[] = [];
  ReponsibleList: any[] = [];
  UOMList: any[] = [];
  ComponentCodeList: any[] = [];
  RepairModeCodeDataList: any[] = [];
  receivedData: SharedDataType | null = null;
  damageForm: FormGroup;
  estimateDoneBy: any[] = [];

  formSelectionData: FormSelectionData = {
    locationCodeName: '',
    repairModeCodeName: '',
    RepairSetItemId: '',
    repairModeCodes: '',
    compCode: '',
    componentCodeName: '',
    damageTypeName: '',
    damageTypeCode: '',
    repairTypeCode: '',
    repairTypeName: '',
    responsibleCode: '',
    uomName: '',
    responsibleName: '',
    estimateDoneById: '',
    length: 0,
    width: 0,
    height: 0,
    qty: 0,
    maxQty: 0,
    partNumberName1: '',
    partNumberName2: '',
    partNumberName3: '',
    partNumberName4: '',
    partNumberName5: '',
    materialRate: 0,
    LabourCharges: 0,
    labourHrs: 0,
    labourRate: 0,
    materialValue: 0,
    labourValue: 0,
    totalValue: 0,
  };

  ContainerNo: string;

  constructor(
    public inject: Injector,
    private damageReportingService: DamageReportingService,
    private sharedService: SharedService,
    private partCodeService: PartCodeService,
    private fb: FormBuilder,
    private indexDbService: IndexDbServiceService,
    private containerService: ContainerService,
    private router: Router,
    private route: ActivatedRoute
  ) {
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
    this.estimateForm = this.fb.group({
      PendingEstimationCompletion: this.fb.array([])
    });
    this.loadInitialData();
    this.indexDbService.getData("T_Container", "MNRKey").then((data: any) => {
      console.log(data);
      this.containerData = data;
    });
    this.getSharedData();
    this.getEstimateDoneBy();
    this.getByContainer();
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
    this.parts.push({
      PartUOMID: '',
      Qty: 0,
      partNo: 0,
      partNo1: 0,
      partNo2: 0,
      partNo3: 0,
      partNo4: 0,
      partNo5: 0,
      MaxQty: 0
    });
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      const containerId = params["id"];
      if (Number(containerId) > 0) {
        this.containerService.getByContainer(containerId)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (data: any) => {
              this.containerData = data[0];
              this.estimationCompletionData = this.containerData?.['PendingEstimationCompletion'] || [];

              if (this.estimationCompletionData && this.estimationCompletionData.length > 0) {
                const estimationData = this.estimationCompletionData[0];
                this.damageForm.patchValue({
                  LocationCode: estimationData.LocationCode,
                  RepairModeCodedesc: estimationData.RepairModeCodedesc,
                  CompCode: estimationData.CompCode,
                  RP1: estimationData.RP1,
                  RP2: estimationData.RP2,
                  Qty: estimationData.Qty,
                  Max: estimationData.Max,
                  Responsible: estimationData.Responsible,
                  UOMID: estimationData.UOMID,
                  Length: estimationData.Length,
                  Width: estimationData.Width,
                  Height: estimationData.Height,
                  PQt1: estimationData.PQt1,
                  PQt2: estimationData.PQt2,
                  PQt3: estimationData.PQt3,
                  PQt4: estimationData.PQt4,
                  PQt5: estimationData.PQt5,
                  Part1UOMID: estimationData.Part1UOMID,
                  Part2UOMID: estimationData.Part2UOMID
                });

                // Update formSelectionData
                this.formSelectionData = {
                  ...this.formSelectionData,
                  locationCodeName: estimationData.LocationCode,
                  repairModeCodeName: estimationData.RepairModeCodedesc,
                  compCode: estimationData.CompCode,
                  damageTypeCode: estimationData.RP1,
                  repairTypeCode: estimationData.RP2,
                  responsibleCode: estimationData.Responsible,
                  length: estimationData.Length,
                  width: estimationData.Width,
                  height: estimationData.Height,
                  qty: estimationData.Qty,
                  maxQty: estimationData.Max,
                  materialRate: estimationData.MaterialRate,
                  labourHrs: estimationData.LabourHrs,
                  labourRate: estimationData.LabourCharges,
                  materialValue: estimationData.MaterialValue,
                  labourValue: estimationData.LabourValue,
                  totalValue: estimationData.TotalValue
                };
              }
            },
            error: (error) => {
              console.error('Error fetching container data:', error);
            }
          });
      }
    });
  }

  getLocationCode() {
    let siteID: number = 4;
    let LocationCode: string = "";

    this.damageReportingService
      .getLocationCode(siteID, LocationCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.LocationCodeList = data;
        },
        error: (error) => {

        },
      });
  }

  getDamageType() {
    let DamageType: string = "";

    this.damageReportingService
      .getDamageType(DamageType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.DamageTypeList = data;
        },
        error: (error) => {
        },
      });
  }

  getRepairType() {
    let RepairTypeItem: string = "";

    this.damageReportingService
      .getRepairType(RepairTypeItem)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairTypeList = data;
        },
        error: (error) => {

        },
      });
  }

  getResponsible() {
    let LovType: string = "Responsible";

    this.damageReportingService
      .GetResponsible(LovType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ReponsibleList = data;
        },
        error: (error) => {

        },
      });
  }

  getUOM() {
    this.damageReportingService
      .GetUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.UOMList = data;
        },
        error: (error) => {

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

    this.damageReportingService
      .GetComponentCode(SiteID, LocationCode, ComponentCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ComponentCodeList = data || [];
        },
        error: (error) => {

          this.ComponentCodeList = [];
        },
      });
  }

  onPartDataReceived(data: any, index: number): void {
    if (data) {
      // Ensure the parts array has enough elements
      while (this.parts.length <= index) {
        this.parts.push({
          PartUOMID: data.PartUOMID,
          Qty: data.Qty,
          partNo: data.partNo,
          partNo1: data.partNo1,
          partNo2: data.partNo2,
          partNo3: data.partNo3,
          partNo4: data.partNo4,
          partNo5: data.partNo5,
          MaxQty: data.MaxQty
        });
      }

      this.parts[index] = {
        ...this.parts[index],
        ...data
      };
      console.log('Updated parts array:', this.parts);
    }
  }


  getSharedData() {
    this.sharedService.sharedData$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.receivedData = data;
      },
      error: (error) => {
      },
    });
  }


  getRepairModeCode(selectedItem: any) {
    const LocationCode = selectedItem.Name;
    let Text: string = "";
    const isLiveRefer = "";
    let OperatorCode: number = this.receivedData?.OperatorID ?? 0;
    let EstimateId: number = this.containerData.ID ?? 0;
    let SiteID: number = 4;

    this.damageReportingService
      .GetRepairModeCode(
        OperatorCode, Text, isLiveRefer, EstimateId, LocationCode, SiteID
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairModeCodeDataList = data || [];
        },
        error: (error) => {

          this.RepairModeCodeDataList = [];
        },
      });
  }
  /// All Dropdown Data /////
  /// Location Code /////
  fillLocationCodeDependent(selectedItem: any) {
    if (!selectedItem) {
      this.ComponentCodeList = [];
      this.RepairModeCodeDataList = [];
      return;
    }
    this.formSelectionData.locationCodeName = selectedItem.Code;
    // Only call each API once
    this.getSharedData();
    this.getRepairModeCode(selectedItem);
    this.getComponentCode(selectedItem);
    // Hide loading spinner in each API's subscribe next/error
  }

  /// Repair Mode Code /////
  SetOnReapirModeCodeChange(selectedItem: any) {
    debugger
    this.formSelectionData.RepairSetItemId = selectedItem.Id;
    this.formSelectionData.repairModeCodes = selectedItem.ModeCode;
    this.formSelectionData.repairModeCodeName = selectedItem.Description;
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

  /// Component Code /////
  fillComponentCodeDependent(selectedItem: any) {
    this.formSelectionData.componentCodeName = selectedItem.Name;
    this.formSelectionData.compCode = selectedItem.Code;
  }

  /// Damage Type /////
  fillDamageTypeDependent(selectedItem: any) {
    this.formSelectionData.damageTypeName = selectedItem.LongName;
    this.formSelectionData.damageTypeCode = selectedItem.Code;
  }

  /// Repair Type /////
  fillRepairTypeDependent(selectedItem: any) {
    this.formSelectionData.repairTypeName = selectedItem.LongName;
    this.formSelectionData.repairTypeCode = selectedItem.Code;
  }

  /// UOM /////
  fillUOMDependent(selectedItem: any) {
    this.formSelectionData.uomName = selectedItem.Code;
  }

  /// Responsible /////
  fillResponsibleDependent(selectedItem: any) {
    this.formSelectionData.responsibleName = selectedItem.Desc;
    this.formSelectionData.responsibleCode = selectedItem.Code;
  }

  /// Estimate Done By /////
  fillEstimateDoneBy(selectedItem: any) {
    this.formSelectionData.estimateDoneById = selectedItem;
    this.damageReportingService.getEstimateDoneBy().subscribe((response: any) => {
      console.log('Response:', response);
      this.estimateDoneBy = response;
    });

  }

  getEstimateDoneBy() {
    this.damageReportingService.getEstimateDoneBy().subscribe((response: any) => {
      console.log('Response:', response);
      this.estimateDoneBy = response;
    });
  }

  ChargeCalculation(){
    debugger;
    const materialCharges = this.estimateForm.get('MaterialRate')?.value * this.estimateForm.get('LabourHrs')?.value;
    const totalCharges = this.estimateForm.get('LabourValue')?.value + materialCharges;
    this.estimateForm.get('TotalValue')?.setValue(totalCharges);
   }


  ////  Material Rate	and labour rate api ////
  repairSetItemDetails() {
    debugger;
    const headersObj: { [key: string]: string } = {};
    headersObj["OperatorId"] = this.receivedData?.OperatorID.toString() || '';
    headersObj["SizeTypeID"] = String(this.containerData?.SizeTypeID || 0);
    headersObj["RepairModeCode"] = this.formSelectionData.repairModeCodes || '';
    headersObj["EstimateId"] = String(this.containerData?.ID || '');
    headersObj["MFgId"] = this.containerData?.MfgId || '';
    headersObj["SiteId"] = '4';
    this.damageReportingService.getRepairSetItemDetails(headersObj)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          console.log('RepairSetItemDetails:', data);
          if (data && data.length > 0) {
            const firstItem = data[0];

            const labourCharges = firstItem.LabourRate * firstItem.ManHours;
            const totalCharges = labourCharges + firstItem.MaterialRate;


            this.formSelectionData.LabourCharges = labourCharges || 0;
            this.formSelectionData.materialRate = firstItem.MaterialRate || 0;
            this.formSelectionData.labourHrs = firstItem.ManHours || 0;

            this.formSelectionData.totalValue = totalCharges || 0;

            // const materialCharges = this.estimateForm.get('MaterialRate')?.value * this.estimateForm.get('LabourHrs')?.value;
            // const totalCharges = this.estimateForm.get('LabourValue')?.value + materialCharges;
            // this.estimateForm.get('TotalValue')?.setValue(totalCharges);
          }
        },
        error: (error) => {
          console.error('Error fetching repair set item details:', error);
        }
      });
  }

  //// Grid Data ////
  addGridData() {

    this.repairSetItemDetails();

    const pendingItems = this.estimateForm.get('PendingEstimationCompletion') as FormArray;

    // Update formSelectionData from damageForm before using it
    this.formSelectionData = {
      ...this.formSelectionData,
      ...this.parts[0] || {},
      partNumberName1: this.parts[0]?.partNo?.toString() || '',
      partNumberName2: this.parts[0]?.partNo1?.toString() || '',
      partNumberName3: this.parts[0]?.partNo2?.toString() || '',
      partNumberName4: this.parts[0]?.partNo3?.toString() || '',
      partNumberName5: this.parts[0]?.partNo4?.toString() || '',
      qty: this.parts[0]?.Qty || 0,
      maxQty: this.parts[0]?.MaxQty || 0,
      uomName: this.parts[0]?.PartUOMID || '',

      labourRate: this.formSelectionData.LabourCharges || 0,
      materialRate: this.formSelectionData.materialRate || 0, 
      labourHrs: this.formSelectionData.labourHrs || 0,
      materialValue: this.formSelectionData.materialValue || 0,
      labourValue: this.formSelectionData.labourValue || 0,
      totalValue: this.formSelectionData.totalValue || 0,



      length: this.damageForm.value.Length || 0,
      height: this.damageForm.value.Height || 0,
      width: this.damageForm.value.Width || 0,
      // qty: this.damageForm.value.Qty || 0,

    };
    const partsData = this.parts
      .filter(part => part && part.partNo)
      .map(part => ({
        partNo: String(part.partNo || ''),
        Qty: part.Qty || 0,
        PartUOMID: Number(part.PartUOMID) || 0
      }));

    // Ensure we have exactly 5 parts entries
    while (partsData.length < 5) {
      partsData.push({
        partNo: '',
        Qty: 0,
        PartUOMID: 0
      });
    }


    // Create a new item to push into the FormArray
    const newItem = this.fb.group({
      ...this.formSelectionData,
      Height: [this.damageForm.value.Height || 0],
      Width: [this.damageForm.value.Width || 0],
      Length: [this.damageForm.value.Length || 0],
      Parts: this.fb.array([])
    });

    // Push the item into the FormArray
    pendingItems.push(newItem);

    // Save or share the data (optional)
    const gridDataSave = {
      formData: this.formSelectionData
    };

    this.sharedService.setGridData(gridDataSave);
  }


  Submit() {
    if (this.damageForm.value) {
      let formData = this.formSelectionData
      const mainFormData = this.damageForm.value;

      // Filter out empty parts and ensure we have valid data
      const partsData = this.parts
        .filter(part => part && part.partNo)
        .map(part => ({
          PartNo: part.partNo || '',
          Qty: part.Qty || 0,
          PartUOMID: Number(part.PartUOMID) || 0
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
        EstimateId: Number(this.containerData?.ID) || 0,
        RepairSetItemId: Number(this.formSelectionData?.RepairSetItemId) || 0,
        RepairModeCode: String(this.formSelectionData?.repairModeCodes || ''),
        RepairModeCodedesc: String(this.formSelectionData?.repairModeCodeName || ''),
        LocationCode: String(this.formSelectionData?.locationCodeName || ''),
        CompCode: String(this.formSelectionData?.compCode || ''),
        RP1: String(this.formSelectionData?.damageTypeCode || ''),
        RP2: String(this.formSelectionData?.repairTypeCode || ''),
        Qty: Number(mainFormData.Qty) || 0,
        Max: String(mainFormData?.Max || '0'),
        Responsible: String(mainFormData?.Responsible || ''),
        Comments: String(mainFormData?.Comments || ''),
        MaterialRate: Number(this.formSelectionData?.materialRate) || 0,
        LabourHrs: Number(this.formSelectionData?.labourHrs) || 0,
        MaterialValue: Number(this.formSelectionData?.materialValue) || 0,
        LabourValue: Number(this.formSelectionData?.labourValue) || 0,
        TotalValue: Number(this.formSelectionData?.totalValue) || 0,
        EstimateDoneBy: String(this.formSelectionData?.estimateDoneById || ''),
        LabourRate: Number(this.formSelectionData?.labourRate) || 0,
        LabourCharges: Number(this.formSelectionData?.LabourCharges) || 0,
        PartPrice: 0,
        Length: Number(mainFormData.Length) || 0,
        Width: Number(mainFormData.Width) || 0,
        Height: Number(mainFormData.Height) || 0,
        UOMID: Number(mainFormData.UOMID) || 0,
        Parts: this.parts.map(part => ({
          partNo: String(part.partNo || ''),
          Qty: Number(part.Qty) || 0,
          PartUOMID: Number(part.PartUOMID) || 0
        }))
      };

      // Create the final payload
      const finalPayload = {
        GeoId: 4,
        EstimateId: Number(this.containerData?.ID) || 0,
        EstimateNo: String(this.receivedData?.EstimateNo || ''),
        EstimateDoneBy: String(this.containerData?.EstimateDoneBy || '4'),
        CSCPlateNo: String(this.containerData?.CSCPlateNo || ''),
        ManfMonthYr: String(this.containerData?.ContMfgYr || ''),
        ContPayLoad: Number(this.containerData?.ContPayload) || 0,
        ContTareWt: Number(this.containerData?.ContTareWeight) || 0,
        ACEPNo: String(this.containerData?.ACEPNo || ''),
        CompleteUpdate: 'C',
        ESTSTATUSTYPE: 'A',
        CrtBy: 'admin',
        MfgId: String(this.containerData?.MfgId || ''),
        DMCurrencyId: 34,
        SiteID: 4,
        MFgName: String(this.containerData?.MfgName || ''),
        Comments: String(this.containerData?.Comments || ''),
        PendingEstimationCompletion: [pendingEstimation]
      };

      console.log('finalPayload', finalPayload);

      // Call the API service
      this.damageReportingService.submitEstimate(finalPayload)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            console.log('Estimate submitted successfully:', response);
            this.router.navigate(['/container']);
          },
          error: (error) => {
            console.error('Error submitting estimate:', error);
          }
        });
    }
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
