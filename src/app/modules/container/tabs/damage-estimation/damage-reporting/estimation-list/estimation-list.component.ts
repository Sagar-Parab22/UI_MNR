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
import { ContainerTypeData } from "../damage-reporting.interface";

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
  LabourRate?: number;
  LabourCharges?: number;
  LabourValue?: number;
  MaterialValue?: number;
  TotalValue?: number;
}

@Component({
  selector: "app-estimation-list",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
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

  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private fb: FormBuilder,
    private containerService: ContainerService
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

    // this.sharedService.estimationData$
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe(data => {
    //     if (data) {
    //       this.setFormData(data);
    //     }
    //   });
    this.sharedService.gridData$
      .pipe(takeUntil(this.destroy$))
      .subscribe((data) => {
        if (data) {
          this.setFormData(data);
        }
      });
  }

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      const containerId = params["id"];
      if (Number(containerId) > 0) {
        this.containerService
          .getByContainer(containerId)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (data: any) => {
              this.containerData = data[0];
              this.estimationCompletionData =
                this.containerData?.["PendingEstimationCompletion"] || [];
              if (
                this.estimationCompletionData &&
                this.estimationCompletionData.length > 0
              ) {
                const estimateForm = this.estimationCompletionData[0];

                this.estimateForm.patchValue({
                  LocationCode: estimateForm.LocationCode,
                  RepairModeCodedesc: estimateForm.RepairModeCodedesc,
                  CompCode: estimateForm.CompCode,
                  RP1: estimateForm.RP1,
                  RP2: estimateForm.RP2,
                  Responsible: estimateForm.Responsible,
                  length: estimateForm.Length,
                  width: estimateForm.Width,
                  height: estimateForm.Height,
                  qty: estimateForm.Qty,
                  maxQty: estimateForm.Max,
                  materialRate: estimateForm.MaterialRate,
                  labourHrs: estimateForm.LabourHrs,
                  labourRate: estimateForm.LabourCharges,
                  materialValue: estimateForm.MaterialValue,
                  labourValue: estimateForm.LabourValue,
                  totalValue: estimateForm.TotalValue,
                });
              }
            },
          });
      }
    });
  }

  setFormData(data: GridData) {
    debugger;
    this.ChargeCalculation();
    if (!data?.formData) return;

    const formData = data.formData;
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;

    // Add new item with form data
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
      Comments: [""],
      Height: [formData.height || 0],
      Width: [formData.width || 0],
      Length: [formData.length || 0],
      Qty: [formData.qty || 0],
      Max: [formData.maxQty || 0],
      PartNo1: [formData.partNumberName1 || ""],
      PartNo2: [formData.partNumberName2 || ""],
      PartNo3: [formData.partNumberName3 || ""],
      PartNo4: [formData.partNumberName4 || ""],
      PartNo5: [formData.partNumberName5 || ""],
      Responsible: [formData.responsibleName || ""],
      MaterialRate: [formData.materialRate || 0],
      LabourHrs: [formData.labourHrs || 0],
      LabourRate: [formData.labourRate || 0],
      LabourCharges: [formData.LabourCharges || 0],
      LabourValue: [formData.labourValue || 0],
      MaterialValue: [formData.materialValue || 0],
      TotalValue: [formData.totalValue || 0],
      Parts: this.fb.array([]),
    });

    pendingItems.push(newItem);
  }

  get pendingItems(): FormArray {
    return this.estimateForm.get("PendingEstimationCompletion") as FormArray;
  }
  ChargeCalculation() {
    debugger;
    const materialCharges =
      this.estimateForm.get("MaterialRate")?.value *
      this.estimateForm.get("LabourHrs")?.value;
    const totalCharges =
      this.estimateForm.get("LabourValue")?.value + materialCharges;
    this.estimateForm.get("TotalValue")?.setValue(totalCharges);
  }

  getPartsArray(item: AbstractControl): FormArray {
    return item.get("Parts") as FormArray;
  }

  addNewRow() {
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;
    const newItem = this.fb.group({
      EstimateId: [0],
      EstimateDtlID: [0],
      RepairSetItemId: [0],
      RepairModeCode: [""],
      RepairModeCodedesc: [""],
      LocationCode: [""],
      CompCode: [""],
      RP1: [""],
      RP2: [""],
      Comments: [""],
      Height: [0],
      Width: [0],
      Length: [0],
      Qty: [0],
      Max: [0],
      PartNo1: [""],
      PartNo2: [""],
      PartNo3: [""],
      PartNo4: [""],
      PartNo5: [""],
      Responsible: [""],
      LabourHrs: [0],
      LabourRate: [0],
      LabourCharges: [0],
      LabourValue: [0],
      MaterialRate: [0],
      MaterialValue: [0],
      TotalValue: [0],
      Parts: this.fb.array([]),
    });
    pendingItems.push(newItem);
  }

  removeRow(index: number) {
    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;
    pendingItems.removeAt(index);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
