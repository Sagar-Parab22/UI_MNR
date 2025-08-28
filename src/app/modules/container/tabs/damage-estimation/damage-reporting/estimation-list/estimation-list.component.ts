import { CommonModule } from "@angular/common";
import {
  AfterViewInit,
  Component,
  Injector,
  Input,
  OnDestroy,
  OnInit,
  inject,
} from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { IndexDbServiceService } from "../service/index-db-service.service";
import {
  SharedService,
  EstimationData,
  GridData,
  PartCodeService,
} from "../service/Estimation-DataShare.service";
import {
  FormBuilder,
  FormGroup,
  FormArray,
  ReactiveFormsModule,
  FormsModule,
  AbstractControl,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { ContainerService } from "../../../../services/container.service";
import {
  ContainerTypeData,
  EstimationPartModel,
  SharedDataType,
} from "../../models/damage-reporting.interface";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";
import { CheckPartCodeService } from "../../../../services/checkPartCode.service";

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
  RepairModeCodeDesc?: string;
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
  PartNo?: string;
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
    FormsModule,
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
  estimationPartsArray: EstimationPartModel[] = [];
  isLoading: boolean = false;
  errorMessage: string = "";
  estimateForm: FormGroup;
  containerData: ContainerTypeData;
  estimationCompletionData: any;
  PendingEstimationCompletion: any[] = [];
  damageReportingMessage: string = "";
  damageReportingType: string = "";
  receivedData: SharedDataType | null = null;
  @Input() readOnly = false;
  estimateTopObj: any = {};
  existingTopEstObject: any = {};
  valueChangeFlag: boolean = false;
  allPartsArray: string[] = [];
  manualChangeFlag: boolean = false;
  estimationObjectArray: any[] = [];
  firstEntryFlag: boolean = false;
  approveStatus: boolean = false;
  containerIDByQueryParam: number = 0;
  populateEstimationPartListFlag: boolean = false;

  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private fb: FormBuilder,
    public containerService: ContainerService,
    public sharedService2: SharedDataService2,
    private partCodeServ: CheckPartCodeService
  ) {
    super(inject);
    this.getSharedData();
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.containerIDByQueryParam = params["id"];
    });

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

    //this.getByContainer();

    this.estimationGridList();
  }

  IsEstimateApproved() {
    this.containerService.IsEstimateApproved(this.estimateTopObj.estimateId);
  }

  onValueChange(index: number): void {
    // this.valueChangeFlag = true;

    const row = this.estimationPartsArray[index];
    const qty = row.Qty || 0;
    const matRate = row.MaterialRate || 0;
    const labourRate = row.LabourRate || 0;
    const labourHrs = row.LabourHrs || 0;

    row.MaterialValue = qty * matRate;
    row.LabourValue = labourHrs * labourRate;
    row.TotalValue = row.MaterialValue + row.LabourValue;

    //console.log('row', row);

    // console.log('estimationPartsArray', this.estimationPartsArray);

    // console.log('updated estimationPartsArray', this.estimationPartsArray);
    this.generateFinalPayload(this.estimationPartsArray);
  }

  // onQtyChange(index: number): void {
  //   this.valueChangeFlag = true;
  //   const row = this.estimationPartsArray[index];
  //   const qty = row.Qty || 0;
  //   const matRate = row.MaterialRate || 0;
  //   const labourRate = row.LabourRate || 0;
  //   const labourHrs = row.LabourHrs || 0;
  //   row.MaterialValue = qty * matRate;
  // }

  getExistingLocationModeArray(): any[] {
    //LocationCode
    //RepairModeCode
    const existingLocationModeArray: any[] = [];

    //console.log('estimationPartsArray now', this.estimationPartsArray);

    this.estimationPartsArray.forEach((row: any) => {
      const locationCode = row.LocationCode;
      const repairModeCode = row.RepairModeCode;

      //
      const newPair = {
        locationCode: locationCode,
        modeCode: repairModeCode,
      };
      existingLocationModeArray.push(newPair);
    });
    //console.log('existingLocationModeArray', existingLocationModeArray);
    return existingLocationModeArray;
  }

  generateFinalPayload(estimationPartsArray: any): void {
    //console.log('generate final payload estimationPartsArray', estimationPartsArray);

    if (Object.keys(this.estimateTopObj).length === 0) {
      this.estimateTopObj = { ...this.existingTopEstObject };
    }

    if (estimationPartsArray.length === 0) {
      this.estimateTopObj.PendingEstimationCompletion = [];
    } else {
      const pendingEstimation = estimationPartsArray.map((row: any) => ({
        EstimateID: this.estimateTopObj.estimateId,
        RepairSetItemId: row.RepairSetItemId,
        RepairModeCode: row.RepairModeCode,
        RepairModeCodeDesc: row.RepairModeCodedesc,
        LocationCode: row.LocationCode,
        CompCode: row.CompCode,
        RP1: row.RP1,
        RP2: row.RP2,
        Comments: row.Comments,
        Height: row.Height,
        Width: row.Width,
        Length: row.Length,
        Qty: row.Qty,
        Max: row.Max,
        Parts: [
          {
            PartNo: row.part1,
            Qty: row.Qty1,
            PartUOMID: row.UOMID1,
          },
          {
            PartNo: row.part2,
            Qty: row.Qty2,
            PartUOMID: row.UOMID2,
          },
          {
            PartNo: row.part3,
            Qty: row.Qty3,
            PartUOMID: row.UOMID3,
          },
          {
            PartNo: row.part4,
            Qty: row.Qty4,
            PartUOMID: row.UOMID4,
          },
          {
            PartNo: row.part5,
            Qty: row.Qty5,
            PartUOMID: row.UOMID5,
          },
        ],
        Responsible: row.Responsible,
        MaterialRate: row.MaterialRate,
        LabourHrs: row.LabourHrs,
        LabourRate: row.LabourRate,
        LabourCharges: row.LabourCharges,
        LabourValue: row.LabourValue,
        MaterialValue: row.MaterialValue,
        TotalValue: row.TotalValue,
      }));

      this.estimateTopObj.PendingEstimationCompletion = pendingEstimation;
    }
    console.log("final payload", this.estimateTopObj);
  }

  hasInvalidQuantity(): boolean {
    return this.estimationPartsArray.some((row) => {
      const max = row.Max || 0;
      const qty = row.Qty || 0;
      return qty > max;
    });
  }
  // calculateMaterialCharges(repairItem: any):void {
  //   repairItem.MaterialValue = repairItem.Qty * repairItem.MaterialRate;
  // }
  // getMaterialValue(repairItem: any): number {
  //   return repairItem.Qty * repairItem.MaterialRate;
  // }

  // calculateTotalCharges(repairItem: any): number {
  //   return repairItem.MaterialValue + repairItem.LabourCharges;
  // }

  // getLabourCharges(repairItem: any): number {
  //   return repairItem.LabourCharges =  repairItem.LabourHrs * repairItem.LabourRate;
  // }

  // calculateLabourCharges(repairItem: any): void {
  //    repairItem.LabourCharges =  repairItem.LabourHrs * repairItem.LabourRate;

  // }

  populateEstimationPartList(estimationData: any) {
    if (this.populateEstimationPartListFlag === true) {
      return;
    }

    console.log("populate estimationData", estimationData);

    estimationData.forEach((estimation: any) => {
      const estimationRow: EstimationPartModel = {
        EstimateId: estimation.EstimateId,
        EstimateDtlID: estimation.EstimateDtlID,
        RepairSetItemId: estimation.RepairSetItemId,
        RepairModeCode: estimation.RepairModeCode,
        RepairModeCodedesc: estimation.RepairModeCodeDesc,
        // RepairModeCode: estimation.ModeCode,
        //  ModeDescription: estimation.ModeDescription,
        LocationCode: estimation.LocationCode,
        CompCode: estimation.CompCode,
        RP1: estimation.RP1,
        RP2: estimation.RP2,
        Comments: estimation.Comments,
        Height: estimation.Height,
        Width: estimation.Width,
        Length: estimation.Length,
        Qty: estimation.Qty,
        Max: estimation.MaxQty,
        part1: estimation.PartNo,
        part2: estimation.PartNo2,
        part3: estimation.PartNo3,
        part4: estimation.PartNo4,
        part5: estimation.PartNo5,
        Responsible: estimation.Responsible,
        MaterialRate: estimation.MaterialRate,
        LabourHrs: estimation.LabourHrs,
        LabourRate: estimation.LabourRate,
        LabourCharges: estimation.LabourCharges,
        LabourValue: estimation.LabourValue,
        MaterialValue: estimation.MaterialValue,
        TotalValue: estimation.TotalValue,
        UOMID1: estimation.Part1UOMID,
        UOMID2: estimation.Part2UOMID,
        UOMID3: estimation.Part3UOMID,
        UOMID4: estimation.Part4UOMID,
        UOMID5: estimation.Part5UOMID,
        Qty1: estimation.PQt1,
        Qty2: estimation.PQt2,
        Qty3: estimation.PQt3,
        Qty4: estimation.PQt4,
        Qty5: estimation.PQt5,
      };

      this.estimationPartsArray.push(estimationRow);

      this.populateEstimationPartListFlag = true;

      //this.estimationPartsArray = [{ ...estimationRow }]
    });

    this.estimationPartsArray.forEach((_, index) => {
      this.onValueChange(index);
    });

    this.allPartsArray = this.estimationPartsArray.flatMap(
      (obj: any) =>
        [obj.part1, obj.part2, obj.part3, obj.part4, obj.part5].filter((p) => p) // remove empty strings
    );

    if (this.estimationPartsArray.length === 0) {
      this.allPartsArray.length = 0;
    }

    this.partCodeServ.setData(this.allPartsArray);
    this.IsEstimateApproved();
  }
  getResponsibleLabel(code: string): string {
    switch (code) {
      case "O":
        return "Owner";
      case "P":
        return "Party";
      case "A":
        return "All";
      default:
        return code;
    }
  }

  addEstimationToRow(estimationObjectArray: any, estimationObject: any) {
    this.estimationObjectArray = estimationObjectArray;
    this.estimateTopObj = {
      estimateId: estimationObject.estimateId,
      estimateDoneBy: estimationObject.estimateDoneBy,
      CompleteUpdate: estimationObject.CompleteUpdate,
      ESTSTATUSTYPE: estimationObject.ESTSTATUSTYPE,
      dmCurrencyId: estimationObject.dmCurrencyId,
      Comments: estimationObject.Comments,
      EstimateNo: estimationObject.EstimateNo,
      CrtBy: Array.isArray(estimationObject.CrtBy)
        ? estimationObject.CrtBy[0]?.toString() || ""
        : estimationObject.CrtBy?.toString() || "",
      PendingEstimationCompletion: [],
    };

    // console.log('estimationObject list', estimationObjectArray);

    // console.log('estimationObject', estimationObject);

    // console.log('estimationPartsArray before', this.estimationPartsArray)

    this.existingTopEstObject = this.estimateTopObj;

    this.estimationPartsArray = [
      ...this.estimationPartsArray,
      ...this.estimationObjectArray,
    ];

    console.log("estimationPartsArray after", this.estimationPartsArray);

    // estimationObjectArray.length=0;
    this.estimationObjectArray.length = 0;

    this.estimationPartsArray.forEach((_, index) => {
      this.onValueChange(index);
    });

    this.allPartsArray = this.estimationPartsArray.flatMap(
      (obj: { part1: any; part2: any; part3: any; part4: any; part5: any }) =>
        [obj.part1, obj.part2, obj.part3, obj.part4, obj.part5].filter((p) => p) // remove empty strings
    );
    if (this.estimationPartsArray.length === 0) {
      this.allPartsArray.length = 0;
      this.partCodeServ.setData(this.allPartsArray);
    }
  }

  getFinalPayLoad() {
    console.log("get final payload");
    if (this.manualChangeFlag) {
      this.manualChangeFlag = false;
      return this.estimateTopObj;
    } else {
      console.log("else executed");

      this.generateFinalPayload(this.estimationPartsArray);

      console.log("final payload getFinalPayLoad", this.estimateTopObj);

      return this.estimateTopObj;
    }
  }
  removeRow(index: number) {
    this.estimationPartsArray.splice(index, 1);
    this.estimationPartsArray = [...this.estimationPartsArray];

    this.allPartsArray = this.estimationPartsArray.flatMap(
      (obj: { part1: any; part2: any; part3: any; part4: any; part5: any }) =>
        [obj.part1, obj.part2, obj.part3, obj.part4, obj.part5].filter((p) => p) // remove empty strings
    );
    if (this.estimationPartsArray.length === 0) {
      this.allPartsArray.length = 0;
      this.partCodeServ.setData(this.allPartsArray);
    }

    console.log("after remove", this.allPartsArray);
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
    // this.route.queryParams.subscribe((params) => {
    //   const containerId = params["id"];
    if (Number(this.containerIDByQueryParam) > 0) {
      this.containerService
        .getByContainer(
          this.containerIDByQueryParam,
          this.receivedData?.IsStandAlone?.toString()
        )
        .subscribe({
          next: (data: any) => {
            this.containerData = data[0];

            // Extract estimation data
            this.estimationCompletionData =
              this.containerData?.["PendingEstimationCompletion"] || [];
            this.PendingEstimationCompletion = [
              ...this.estimationCompletionData,
            ]; // if needed for view binding

            this.existingTopEstObject = {
              estimateId: this.containerData?.ID,
              estimateDoneBy: this.containerData?.EstimateDoneBy,
              CompleteUpdate: "U",
              ESTSTATUSTYPE: "A",
              dmCurrencyId: this.containerData?.["DMCurrencyId"],
              EstimateNo: this.containerData?.EstimateNo,
              CrtBy: Array.isArray(this.containerData?.["CrtBy"])
                ? this.containerData?.["CrtBy"][0]?.toString() || ""
                : this.containerData?.["CrtBy"]?.toString() || "",
              PendingEstimationCompletion: [],
            };
            this.populateEstimationPartList(this.estimationCompletionData);

            const pendingItems = this.estimateForm.get(
              "PendingEstimationCompletion"
            ) as FormArray;

            // Clear existing form array to avoid duplicate entries
            pendingItems.clear();

            // Send data to shared service for other components if needed
            this.sharedService.setGridDataList(this.estimationCompletionData);

            // Populate the form array
            if (this.estimationCompletionData.length > 0) {
              this.estimationCompletionData.forEach(
                (estimate: ContainerData) => {
                  const newItem = this.createEstimationItem(estimate); // map API object to formGroup
                  this.setupValueChangeSubscriptions(newItem); // add any value change logic
                  pendingItems.push(newItem); // push to FormArray
                }
              );
            }
          },
          error: (error) => {
            console.error("Error fetching container data:", error);
          },
        });
    }
    //});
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
      RepairModeCodeDesc: formData.RepairModeCodedesc,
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
      PartNo: formData.partNumberName1,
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
      RepairModeCodedesc: [data.RepairModeCodeDesc || ""],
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
      PartNo1: [data.PartNo || ""],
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

  removeRow2(index: number) {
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
