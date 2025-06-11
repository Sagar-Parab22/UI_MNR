import { CommonModule } from "@angular/common";
import { Component, Injector, OnDestroy, OnInit, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { IndexDbServiceService } from "../service/index-db-service.service";
import {
  SharedService,
  EstimationData,
  GridData,
} from "../service/Estimation-DataShare.service";
import {
  FormBuilder,
  FormGroup,
  FormArray,
  ReactiveFormsModule,
  AbstractControl,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { ContainerService } from "../../../../services/container.service";
import {
  ContainerTypeData,
  SharedDataType,
} from "../../models/damage-reporting.interface";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

interface ContainerData {
  ID: number;
  ContainerNo: string;
  Code: string;
  ISOSzType: string;
  EstimateNo: string;
  EstimateId?: number;
  EstimateDtlID?: number;
  RepairSetItemId?: number;
  RepairModeCode?: string;
  RepairModeCodedesc?: string;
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
  LabourRate?: number;
  LabourCharges?: number;
  LabourValue?: number;
  MaterialValue?: number;
  TotalValue?: number;
  Comments?: string;
}

@Component({
  selector: "app-estimation-list",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./estimation-list.component.html",
  styleUrl: "./estimation-list.component.css",
})
export class EstimationListComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  private destroy$ = new Subject<void>();
  private route = inject(ActivatedRoute);
  estimationList: EstimationData[] = [];
  isLoading: boolean = false;
  errorMessage: string = "";
  estimateForm: FormGroup;
  containerData: ContainerTypeData;
  estimationCompletionData: any;
  PendingEstimationCompletion: any[] = [];
  damageReportingMessage: string = "";
  damageReportingType: string = "";
  receivedData: SharedDataType | null = null;

  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private fb: FormBuilder,
    private containerService: ContainerService,
    public sharedService2: SharedDataService2
  ) {
    super(inject);
    this.getSharedData();
  }

  ngOnInit() {
    this.estimateForm = this.fb.group({
      ACEPNo: [""],
      CSCPlateNo: [""],
      Comments: [""],
      CompleteUpdate: [""],
      ContPayLoad: [0],
      ContTareWt: [0],
      CrtBy: [""],
      DMCurrencyId: [0],
      ESTSTATUSTYPE: [""],
      EstimateDoneBy: [""],
      EstimateId: [0],
      EstimateNo: [""],
      GeoId: [0],
      MFgName: [""],
      ManfMonthYr: [""],
      MfgId: [0],
      PendingEstimationCompletion: this.fb.array([]),
    });

    this.sharedService.gridData$
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data) {
          this.setFormData(data);
        }
      });

    this.sharedService.getSharedData().subscribe((data) => {
      this.receivedData = data;
      if (this.receivedData) {
        this.getByContainer();
      }
    });

    this.estimationGridList();
  }

  ngDocheck() {
    this.estimationGridList();
  }

  getSharedData() {
    this.sharedService.sharedData$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.receivedData = data;
      },
      error: (error) => {},
    });
  }

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      const containerId = params["id"];
      if (Number(containerId) > 0) {
        this.containerService
          .getByContainer(containerId, this.receivedData?.IsStandAlone?.toString())
          .subscribe({
            next: (data: any) => {
              this.containerData = data[0];
  
              // Extract estimation data
              this.estimationCompletionData = this.containerData?.["PendingEstimationCompletion"] || [];
              this.PendingEstimationCompletion = [...this.estimationCompletionData]; // if needed for view binding
  
              const pendingItems = this.estimateForm.get("PendingEstimationCompletion") as FormArray;
  
              // Clear existing form array to avoid duplicate entries
              pendingItems.clear();
  
              // Send data to shared service for other components if needed
              this.sharedService.setGridDataList(this.estimationCompletionData);
  
              // Populate the form array
              if (this.estimationCompletionData.length > 0) {
                this.estimationCompletionData.forEach((estimate: ContainerData) => {
                  const newItem = this.createEstimationItem(estimate); // map API object to formGroup
                  this.setupValueChangeSubscriptions(newItem); // add any value change logic
                  pendingItems.push(newItem); // push to FormArray
                });
              }
            },
            error: (error) => {
              console.error("Error fetching container data:", error);
            },
          });
      }
    });
  }

  private setupValueChangeSubscriptions(formGroup: FormGroup): void {
    formGroup
      .get("MaterialRate")
      ?.valueChanges.subscribe(() => this.calculateCharges(formGroup));
    formGroup
      .get("LabourHrs")
      ?.valueChanges.subscribe(() => this.calculateCharges(formGroup));
    formGroup
      .get("LabourRate")
      ?.valueChanges.subscribe(() => this.calculateCharges(formGroup));
  }

  setFormData(data: GridData) {
    if (!data?.formData) return;

    const formData = data.formData;
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;

    // Create new item using the helper method
    const newItem = this.createEstimationItem({
      RepairModeCode: formData.repairModeCodes,
      RepairModeCodedesc: formData.RepairModeCodedesc,
      LocationCode: formData.locationCodeName,
      CompCode: formData.componentCodeName,
      RepairSetItemId: Number(formData.RepairSetItemId),
      RP1: formData.damageTypeName,
      RP2: formData.repairTypeName,
      Height: formData.height,
      Width: formData.width,
      Length: formData.length,
      Qty: formData.qty,
      Max: formData.maxQty,
      PartNo1: formData.partNumberName1,
      PartNo2: formData.partNumberName2,
      PartNo3: formData.partNumberName3,
      PartNo4: formData.partNumberName4,
      PartNo5: formData.partNumberName5,
      Responsible: formData.responsibleName,
      MaterialRate: formData.materialRate,
      LabourHrs: formData.labourHrs,
      LabourRate: formData.labourRate,
      LabourCharges: formData.LabourCharges,
      LabourValue: formData.labourValue,
      MaterialValue: formData.materialValue,
      TotalValue: formData.totalValue,
    });

    if (this.isDuplicateEntry(pendingItems, newItem)) {
      setTimeout(() => {
        this.damageReportingMessage = "Duplicate entry found for Repair mode.";
        this.damageReportingType = "error";
      }, 1000);
      return;
    }

    this.setupValueChangeSubscriptions(newItem);
    pendingItems.push(newItem);
    this.ChargeCalculation();
    this.sharedService.setGridDataList(pendingItems.value);
  }

  addNewRow() {
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;
    const newItem = this.createEstimationItem();
    this.setupValueChangeSubscriptions(newItem);
    pendingItems.push(newItem);
  }

  // Add method to calculate charges
  private calculateCharges(formGroup: FormGroup): void {
    const materialRate = formGroup.get("MaterialRate")?.value || 0;
    const labourHrs = formGroup.get("LabourHrs")?.value || 0;
    const labourRate = formGroup.get("LabourRate")?.value || 0;

    const materialValue = materialRate * labourHrs;
    const labourValue = labourRate * labourHrs;
    const totalValue = materialValue + labourValue;

    formGroup.patchValue(
      {
        MaterialValue: materialValue,
        LabourValue: labourValue,
        TotalValue: totalValue,
      },
      { emitEvent: false }
    );
  }

  // Update ChargeCalculation method
  ChargeCalculation(): void {
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;
    pendingItems.controls.forEach((item) => {
      if (item instanceof FormGroup) {
        this.calculateCharges(item);
      }
    });
  }

  private createEstimationItem(data: Partial<ContainerData> = {}): FormGroup {
    return this.fb.group({
      EstimateId: [data.EstimateId || 0],
      EstimateDtlID: [data.EstimateDtlID || 0],
      RepairSetItemId: [data.RepairSetItemId || 0],
      RepairModeCode: [data.RepairModeCode || ""],
      RepairModeCodedesc: [data.RepairModeCodedesc || ""],
      LocationCode: [data.LocationCode || ""],
      CompCode: [data.CompCode || ""],
      RP1: [data.RP1 || ""],
      RP2: [data.RP2 || ""],
      Comments: [data.Comments || ""],
      Height: [data.Height || 0],
      Width: [data.Width || 0],
      Length: [data.Length || 0],
      Qty: [data.Qty || 0],
      Max: [data.Max || 0],
      PartNo1: [data.PartNo1 || ""],
      PartNo2: [data.PartNo2 || ""],
      PartNo3: [data.PartNo3 || ""],
      PartNo4: [data.PartNo4 || ""],
      PartNo5: [data.PartNo5 || ""],
      Responsible: [data.Responsible || ""],
      MaterialRate: [data.MaterialRate || 0],
      LabourHrs: [data.LabourHrs || 0],
      LabourRate: [data.LabourRate || 0],
      LabourCharges: [data.LabourCharges || 0],
      LabourValue: [data.LabourValue || 0],
      MaterialValue: [data.MaterialValue || 0],
      TotalValue: [data.TotalValue || 0],
      Parts: this.fb.array([]),
    });
  }

  get pendingItems(): FormArray {
    return this.estimateForm.get("PendingEstimationCompletion") as FormArray;
  }

  getPartsArray(item: AbstractControl): FormArray {
    return item.get("Parts") as FormArray;
  }

  removeRow(index: number) {
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;
    pendingItems.removeAt(index);
    this.sharedService.setGridDataList(pendingItems.value);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  estimationGridList() {
    this.sharedService.setGridDataList(this.estimationCompletionData);
  }

  // Method to check duplicate in the FormArray
  isDuplicateEntry(pendingItems: FormArray, newData: FormGroup): boolean {
    const newVal = newData.value;

    return pendingItems.controls.some((control: AbstractControl) => {
      const existingVal = control.value;

      return (
        (existingVal.RepairModeCode || "").trim() ===
          (newVal.RepairModeCode || "").trim() &&
        (existingVal.LocationCode || "").trim() ===
          (newVal.LocationCode || "").trim() &&
        (existingVal.CompCode || "").trim() === (newVal.CompCode || "").trim()
      );
    });
  }
}
