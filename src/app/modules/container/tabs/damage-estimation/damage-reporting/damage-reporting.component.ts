import {
  AfterViewChecked,
  AfterViewInit,
  Component,
  EventEmitter,
  inject,
  Injector,
  Input,
  NgModule,
  OnDestroy,
  OnInit,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
} from "@angular/core";
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from "./add-part/add-part.component";
import { CommonModule } from "@angular/common";
import { EstimationListComponent } from "./estimation-list/estimation-list.component";
import { Subject, takeUntil } from "rxjs";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";

import { DamageReportingService } from "./service/damage-reporting.service";
import {
  PartCodeService,
  SharedService,
} from "./service/Estimation-DataShare.service";
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { input } from "@angular/core";
import { IndexDbServiceService } from "./service/index-db-service.service";
import { Router, ActivatedRoute } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { EstimationStateService } from "./service/estimation-state.service";
import {
  ContainerTypeData,
  FormSelectionData,
  Part,
  PartCodeSharedType,
  SharedDataType,
  PendingEstimation,
} from "../models/damage-reporting.interface";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { ContainerDataService } from "../../../services/container-data.service";
import { CheckPartCodeService } from "../../../services/checkPartCode.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { LoaderComponent } from "../../../../../shared/components/loader/loader.component";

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
    NzIconModule,
    StatusMessageComponent,
    LoaderComponent,
  ],
  templateUrl: "./damage-reporting.component.html",
  styleUrl: "./damage-reporting.component.css",
})
export class DamageReportingComponent implements OnDestroy, OnInit {
  @ViewChildren("partComp") partComponents!: QueryList<AddPartComponent>;

  containerData: ContainerTypeData;
  estimationCompletionData: any[] = [];
  parts: Part[] = [];
  private destroy$ = new Subject<void>();
  LocationCodeList: any[] = [];
  estimateForm: FormGroup;
  estimateDoneById: any;
  RepairSetItemDetailsData: any[] = [];
  partsData: Part[] = [];
  isPrintEnabled: boolean = false;
  RepairModeCodeList: string[];
  DamageTypeList: any[] = [];
  RepairTypeList: any[] = [];
  ReponsibleList: any[] = [];
  UOMList: any[] = [];
  ComponentCodeList: any[] = [];
  RepairModeCodeDataList: any[] = [];
  receivedData: SharedDataType | null = null;
  damageForm: FormGroup;
  pendingDelete = false;
  estimateDoneBy: any[] = [];
  EstimationStatus: string = "";
  damageReportingMax: number = 0;
  pendingEstimationNewData: any;
  isDuplicateRepairModeCode: boolean = false;
  estimateType: string = "";
  formSelectionData: FormSelectionData = {
    locationCodeName: "",
    repairModeCodeName: "",
    RepairModeCodedesc: "",
    RepairSetItemId: "",
    repairModeCodes: "",
    compCode: "",
    componentCodeName: "",
    damageTypeName: "",
    damageTypeCode: "",
    repairTypeCode: "",
    repairTypeName: "",
    responsibleCode: "",
    uomName: "",
    responsibleName: "",
    estimateDoneById: "",
    length: 0,
    width: 0,
    height: 0,
    qty: 0,
    maxQty: 0,
    partNumberName1: "",
    partNumberName2: "",
    partNumberName3: "",
    partNumberName4: "",
    partNumberName5: "",
    materialRate: 0,
    LabourCharges: 0,
    labourHrs: 0,
    labourRate: 0,
    materialValue: 0,
    labourValue: 0,
    totalValue: 0,
  };
  EstimationID: number;
  userCrtBy: string;
  damageReportingMessage: string = "";

  ContainerNo: string;
  operatorID: number;
  itemDataObject: any = {
    GeoId: 4,
    ErrorMsg: "",
  };
  estimationObject: any = {};
  estimationDamageList: any[] = [];
  estimationStateObject: any = {};
  estimageDoneByFlag: boolean = true;
  currencyFlag: boolean = true;
  selectedLocationCode: string = "";
  selectedModeCode: string = "";
  locationModeArray: { locationCode: string; modeCode: string }[] = [];
  existingLocationModeArray: any[] = [];
  statusType: "success" | "error" = "success";
  statusMessage: string | null = null;
  locationModeCodeExistFlag: boolean = false;
  loading: boolean = false;
  locModeNewPair = {
    locationCode: "",
    modeCode: "",
  };
  isSubmitted = false;
  @Input() readOnly = false;
  @Output() submitted = new EventEmitter<void>();
  @ViewChild("estimationListRef") estimationListRef!: EstimationListComponent;

  containerDataService = inject(ContainerDataService);
  estimateService = inject(EstimationStateService);
  constructor(
    public inject: Injector,
    private damageReportingService: DamageReportingService,
    private sharedService: SharedService,
    private partCodeService: PartCodeService,
    private fb: FormBuilder,
    private indexDbService: IndexDbServiceService,
    public containerService: ContainerService,
    private router: Router,
    private route: ActivatedRoute,
    public sharedDataService: SharedDataService,
    public sharedService2: SharedDataService2,
    private partCodeServ: CheckPartCodeService
  ) {
    //this.initForm();
    this.initDamageForm();
  }

  ngOnInit(): void {
    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    // Ensure userCrtBy is always a string, not an array
    this.userCrtBy = Array.isArray(userDetails.ID)
      ? userDetails.ID[0]?.toString() || ""
      : userDetails.ID?.toString() || "";
    this.route.queryParamMap.subscribe((params) => {
      const idParam = params.get("id");
      this.EstimationID = idParam ? +idParam : 0;
      // console.log('Estimation ID', this.EstimationID);
    });

    this.estimateService.getEstimationState().subscribe((data) => {
      this.estimationStateObject = data;
      //console.log('estimation state object', this.estimationStateObject);
    });

    this.estimationObject = this.createEstimationObj();

    this.containerDataService.containerDataID$.subscribe((data) => {
      this.operatorID = data;
      this.itemDataObject.OperatorID = this.operatorID;
    });

    this.estimateForm = this.fb.group({
      PendingEstimationCompletion: this.fb.array([]),
    });
    this.loadInitialData();
    this.getEstimateDoneBy();

    this.getSharedData();
    this.getByContainer();

    this.sharedService.getPartData().subscribe((data) => {
      // console.log("Received in Component B:", data);
      this.partsData = data;
    });

    this.IsEstimateApproved();
    this.getScreenEstimateStatus();
  }

  IsEstimateApproved() {
    this.containerService.IsEstimateApproved(this.EstimationID);
  }

  addLocationModePair(): void {
    this.locationModeArray =
      this.estimationListRef.getExistingLocationModeArray();
    if (!this.locModeNewPair.locationCode || !this.locModeNewPair.modeCode) {
      return;
    }
    this.locationModeCodeExistFlag = this.locationModeArray.some(
      (pair) =>
        pair.locationCode === this.locModeNewPair.locationCode &&
        pair.modeCode === this.locModeNewPair.modeCode
    );
  }

  pushToLocationModeArray(): boolean {
    let returnValue = true;
    this.addLocationModePair();

    if (!this.locationModeCodeExistFlag) {
      this.locationModeArray.push({
        locationCode: this.damageForm.value.LocationCode,
        modeCode: this.formSelectionData.repairModeCodes,
      });
    } else {
      this.statusMessage = "LocationCode And Mode Code already exists.";
      this.statusType = "error";
      this.getLocationCode();
      this.getRepairType();
      returnValue = false;
    }

    return returnValue;
  }

  addGridData() {
    if (this.pushToLocationModeArray()) {
      this.onAddPartToGrid();
      this.parts = []; // temporary
      this.addEstimateToGrid();
      this.loadInitialData();
      this.damageForm.reset();
    }
  }
  // Utility method to ensure CrtBy is always a string
  private ensureCrtByIsString(value: any): string {
    if (Array.isArray(value)) {
      return value[0]?.toString() || "";
    }
    return value?.toString() || "";
  }

  submit(completeUpdt: string) {
    // Check if any row has invalid quantity (Qty > Max)
    if (this.estimationListRef?.hasInvalidQuantity()) {
      this.sharedService2.setStatusMessage(
        "Cannot submit: Some quantities exceed their maximum values. Please correct the quantities first.",
        "error"
      );
      return;
    }

    const finalPayLoadObj = this.estimationListRef.getFinalPayLoad();
    //finalPayLoadObj.CurrencyID = this.estimationStateObject.dmCurrencyId;
    finalPayLoadObj.CompleteUpdate = completeUpdt;
    finalPayLoadObj.estimateDoneBy = this.damageForm.value.EstimateDoneBy;
    finalPayLoadObj.dmCurrencyId = this.estimationStateObject.dmCurrencyId;
    // Ensure CrtBy is always a string, not an array
    finalPayLoadObj.CrtBy = this.ensureCrtByIsString(finalPayLoadObj.CrtBy);
    if (
      this.estimationStateObject.dmCurrencyId < 1 ||
      this.estimationStateObject.dmCurrencyId === undefined
    ) {
      this.currencyFlag = false;
      if (this.estimageDoneByFlag) {
        return;
      }
    }

    // console.log('finalPayLoadObj.estimateDoneBy', finalPayLoadObj.estimateDoneBy);
    // console.log('this.formSelectionData.estimateDoneById', this.formSelectionData.estimateDoneById);

    if (Number(finalPayLoadObj.estimateDoneBy) > 0) {
      this.estimageDoneByFlag = true;
    } else {
      this.estimageDoneByFlag = false;
      return;
    }

    //console.log("finalPayLoadObj", finalPayLoadObj);

    this.damageReportingService
      .submitEstimate(finalPayLoadObj)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          //  setTimeout(() => {
          this.damageReportingMessage = response.description;
          this.statusType = "error";
          //  }, 1000);s
          this.damageReportingMessage = response.messages[0].description;
          setTimeout(() => {
            this.damageReportingMessage = "";
          }, 1000);
          if (completeUpdt === "C") {
            this.submitted.emit();
            const screenStatusPayload = {
              estimateId: this.EstimationID,
              screenName: "ApproveEstimation",
              userId: Number(this.userCrtBy),
              siteId: 4,
            };

            this.containerService
              .addScreenEstimateStatus(screenStatusPayload)
              .subscribe({
                next: (data) => {
                  console.log("Screen estimate status data:", data);
                },
              });
          } else if (completeUpdt === "U") {
            this.sharedDataService.setSuccessMessage(
              "Damage Estimation updated successfully."
            );
            this.isPrintEnabled = true;
          }
        },
        error: (error) => {
          console.error("Error submitting estimate:", error);
        },
      });
  }

  onAddPartToGrid() {
    this.estimationObject.PendingEstimationCompletion = [];
    const partsData = this.partComponents
      .map((comp) => comp.getFormData())
      .filter((data) => !!data); // only valid forms

    if (partsData.length !== this.parts.length) {
      // alert("Please fill all required fields.");
      return;
    }

    this.partsFormArray.clear();

    partsData.forEach((part) => {
      this.partsFormArray.push(
        this.fb.group({
          PartNo: [part.partNo],
          Qty: [part.Qty],
          MaxQty: [part.MaxQty],
          PartUOMID: [part.PartUOMID],
        })
      );
    });

    this.damageForm.patchValue({
      RP1: this.formSelectionData.damageTypeName,
      RP2: this.formSelectionData.repairTypeName,
      RepairSetItemId: this.formSelectionData.RepairSetItemId,
      RepairModeCode: this.formSelectionData.repairModeCodes,
      RepairModeCodedesc: this.formSelectionData.RepairModeCodedesc,
      MaterialRate: this.formSelectionData.materialRate,
      LabourHrs: this.formSelectionData.labourHrs,
      LabourRate: this.formSelectionData.labourRate,
      //MaterialValue:this.formSelectionData.materialRate,
      LabourValue: this.formSelectionData.LabourCharges || 0,

      // TotalValue: [0],
      // LabourRate: [0],
    });

    this.estimationObject.estimateId = this.EstimationID;
    this.estimationObject.CompleteUpdate = "U";
    this.estimationObject.ESTSTATUSTYPE = "A";
    this.estimationObject.dmCurrencyId =
      this.estimationStateObject.dmCurrencyId;
    this.estimationObject.Comments = this.estimationStateObject.Comments;
    (this.estimationObject.EstimateNo = String(
      this.receivedData?.EstimateNo || ""
    )),
      (this.estimationObject.CrtBy = this.userCrtBy);

    this.estimationObject.PendingEstimationCompletion.push(
      this.damageForm.value
    );

    console.log("estimation object", this.estimationObject);

    //this.estimationListRef.addEstimationToRow(this.estimationObject,);
  }

  initDamageForm() {
    this.damageForm = this.fb.group({
      EstimateId: [0],
      LocationCode: ["", Validators.required],
      RepairModeCode: [""],
      RepairSetItemId: [0],
      RepairModeCodedesc: ["", Validators.required],
      CompCode: ["", Validators.required],
      RP1: ["", Validators.required],
      RP2: [0, [Validators.required, Validators.min(0)]],
      Qty: [0, [Validators.required, Validators.min(0)]],
      Max: [0],
      Responsible: ["", Validators.required],
      //PartNo: [""],
      Comments: [""],
      UOMID: [0],
      Length: [0],
      Width: [0],
      Height: [0],
      MaterialRate: [0],
      LabourHrs: [0],
      MaterialValue: [0],
      LabourValue: [0],
      TotalValue: [0],
      LabourRate: [0],
      PartPrice: [0],
      // PQt1: [0],
      // PQt2: [0],
      // PQt3: [0],
      // PQt4: [0],
      // PQt5: [0],
      // Part1UOMID: [0],
      // Part2UOMID: [0],
      EstimateDoneBy: [""],
      Parts: this.fb.array([]),
    });

    // Add validator for Qty to check against Max
    this.damageForm.get("Qty")?.setValidators([
      Validators.required,
      Validators.min(0),
      (control) => {
        const max = this.damageForm.get("Max")?.value || 0;
        const qty = control.value || 0;
        return qty > max ? { maxExceeded: true } : null;
      },
    ]);

    // Subscribe to Qty changes to validate against Max
    this.damageForm.get("Qty")?.valueChanges.subscribe((qty) => {
      const max = this.damageForm.get("Max")?.value || 0;
      if (qty > max) {
        this.damageForm.get("Qty")?.setValue(max);
      }
    });
  }

  createEstimationObj(): any {
    return {
      estimateId: this.EstimationID,
      estimateDoneBy: "",
      CompleteUpdate: "U", //"C" for submit
      ESTSTATUSTYPE: "A",
      dmCurrencyId: this.estimationStateObject.dmCurrencyId,
      Comments: this.estimationStateObject.Comments,
      PendingEstimationCompletion: [],
      EstimateNo: String(this.receivedData?.EstimateNo || ""),
      CrtBy: Array.isArray(this.userCrtBy)
        ? this.userCrtBy[0]?.toString() || ""
        : this.userCrtBy?.toString() || "",
    };
  }

  get partsFormArray(): FormArray {
    return this.damageForm.get("Parts") as FormArray;
  }

  addEstimateToGrid() {
    const pendingEstimateArray =
      this.estimationObject.PendingEstimationCompletion;

    //console.log("pendingEstimateArray:", pendingEstimateArray);
    this.estimationDamageList = [];
    this.estimationDamageList = pendingEstimateArray.map((item: any) => {
      const cloned: any = {
        EstimateId: item.EstimateId,
        RepairSetItemId: item.RepairSetItemId,
        RepairModeCode: item.RepairModeCode,
        RepairModeCodedesc: item.RepairModeCodedesc,
        LocationCode: item.LocationCode,
        CompCode: item.CompCode,
        RP1: item.RP1,
        RP2: item.RP2,
        Qty: item.Qty,
        Max: item.Max,
        Responsible: item.Responsible,
        MaterialRate: item.MaterialRate,
        LabourHrs: item.LabourHrs,
        MaterialValue: item.MaterialValue,
        LabourValue: item.LabourValue,
        TotalValue: item.TotalValue,
        LabourRate: item.LabourRate,
        PartPrice: item.PartPrice,
        Length: item.Length,
        Width: item.Width,
        Height: item.Height,
        UOMID: item.UOMID,
      };

      for (let i = 0; i < 5; i++) {
        cloned[`part${i + 1}`] = item.Parts?.[i]?.PartNo || "";
        cloned[`Qty${i + 1}`] = item.Parts?.[i]?.Qty || 0;
        cloned[`UOMID${i + 1}`] = item.Parts?.[i]?.PartUOMID || 0;
      }
      return cloned;
    });

    console.log("EstimationDamageList:", this.estimationDamageList);
    this.estimationListRef.addEstimationToRow(
      this.estimationDamageList,
      this.estimationObject
    );
    this.estimationObject.PendingEstimationCompletion = [];
  }
  private initForm() {
    this.damageForm = this.fb.group({
      LocationCode: ["", Validators.required],
      RepairModeCodedesc: ["", Validators.required],
      CompCode: ["", Validators.required],
      RP1: ["", Validators.required],
      RP2: [0, [Validators.required, Validators.min(0)]],
      Qty: [0, [Validators.required, Validators.min(0)]],
      Max: [0],
      Responsible: ["", Validators.required],
      PartNo: [""],
      Comments: [""],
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
      EstimateDoneBy: [""],
    });

    // Add validator for Qty to check against Max
    this.damageForm.get("Qty")?.setValidators([
      Validators.required,
      Validators.min(0),
      (control) => {
        const max = this.damageForm.get("Max")?.value || 0;
        const qty = control.value || 0;
        return qty > max ? { maxExceeded: true } : null;
      },
    ]);

    // Subscribe to Qty changes to validate against Max
    this.damageForm.get("Qty")?.valueChanges.subscribe((qty) => {
      const max = this.damageForm.get("Max")?.value || 0;
      if (qty > max) {
        this.damageForm.get("Qty")?.setValue(max);
      }
    });
  }

  private loadInitialData() {
    //const selectedItem =0;
    this.getLocationCode();
    this.getDamageType();
    this.getRepairType();
    this.getResponsible();
    // this.getRepairModeCode(selectedItem)
    this.damageForm.get("RepairModeCodedesc")?.setValue(null);
    this.getUOM();
    this.addPartComponent;
  }

  addPartComponent() {
    if (this.damageForm.invalid) {
      this.damageForm.markAllAsTouched(); // optional: show validation errors
      return;
    }
    const newIndex = this.parts.length;
    this.parts.push({
      PartUOMID: "",
      Qty: 0,
      partNo: 0,
      partNo1: 0,
      partNo2: 0,
      partNo3: 0,
      partNo4: 0,
      partNo5: 0,
      MaxQty: 0,
      partDtlNo: "",
    });
  }

  onCancel() {
    this.router.navigate(["/container"]);
  }

  onReset() {
    this.damageForm.reset();
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      const containerId = params["id"];
      if (Number(containerId) > 0) {
        // Ensure we have the required data before making the API call
        if (this.receivedData === null) {
          this.sharedService.sharedData$
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: (data) => {
                this.receivedData = data;
                this.makeContainerApiCall(containerId);
              },
              error: (error) => {
                console.error("Error getting shared data:", error);
              },
            });
        } else {
          this.makeContainerApiCall(containerId);
        }
      }
    });
  }

  private makeContainerApiCall(containerId: string): void {
    const isStandAlone = this.receivedData?.IsStandAlone?.toString() || "false";
    this.containerService
      .getByContainer(containerId, isStandAlone)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.containerData = data[0];
          this.EstimationStatus = this.containerData?.["EstimateStatus"];
          this.estimationCompletionData =
            this.containerData?.["PendingEstimationCompletion"] || [];

          if (
            this.estimationCompletionData &&
            this.estimationCompletionData.length > 0
          ) {
            const estimationData = this.estimationCompletionData[0];

            console.log("this.containerData:", this.containerData);

            this.damageForm.patchValue({
              EstimateDoneBy: this.containerData.EstimateDoneBy,
              LocationCode: "",
              RepairModeCodeDesc: "",
              CompCode: "",
              RP1: "",
              RP2: "",
              Qty: "",
              Max: "",
              Responsible: "",
              UOMID: "",
              Length: "",
              Width: "",
              Height: "",
              PQt1: "",
              PQt2: "",
              PQt3: "",
              PQt4: "",
              PQt5: "",
              Part1UOMID: "",
              Part2UOMID: "",
            });

            // Update formSelectionData
            this.formSelectionData = {
              ...this.formSelectionData,
              locationCodeName: estimationData.LocationCode,
              repairModeCodeName: estimationData.RepairModeCodeDesc,
              compCode: estimationData.CompCode,
              damageTypeCode: estimationData.RP1,
              repairTypeCode: estimationData.RP2,
              responsibleCode: estimationData.responsibleCode,
              length: estimationData.Length,
              width: estimationData.Width,
              height: estimationData.Height,
              qty: estimationData.Qty,
              maxQty: this.damageReportingMax,
              materialRate: estimationData.MaterialRate,
              labourHrs: estimationData.LabourHrs,
              labourRate: estimationData.LabourCharges,
              materialValue: estimationData.MaterialValue,
              labourValue: estimationData.LabourValue,
              totalValue: estimationData.TotalValue,
              partNumberName1: estimationData.PartNo,
              partNumberName2: estimationData.PartNo2,
              partNumberName3: estimationData.PartNo3,
              partNumberName4: estimationData.PartNo4,
              partNumberName5: estimationData.PartNo5,
            };
          }
        },
        error: (error) => {
          console.error("Error fetching container data:", error);
        },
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
        error: (error) => {},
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
        error: (error) => {},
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
        error: (error) => {},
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
        error: (error) => {},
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
        error: (error) => {},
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
          MaxQty: data.MaxQty,
          partDtlNo: data.partDtlNo || "",
        });
      }

      this.parts[index] = {
        ...this.parts[index],
        ...data,
      };
      console.log("Updated parts array:", this.parts);
    }
  }

  getSharedData() {
    this.sharedService.sharedData$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.receivedData = data;
      },
      error: (error) => {},
    });
  }

  getRepairModeCode(selectedItem: any) {
    const LocationCode = selectedItem.Code;
    let Text: string = "";
    const isLiveRefer = "";
    // let OperatorCode: number = this.receivedData?.OperatorID ?? 0;
    let OperatorCode: number = this.receivedData?.IsStandAlone
      ? Number(this.containerData?.OperatorId) || 0
      : Number(this.receivedData?.OperatorID) || 0;
    let EstimateId: number = this.receivedData?.IsStandAlone
      ? Number(this.containerData?.ID) || 0
      : Number(this.receivedData?.EstimationID) || 0;
    let SiteID: number = 4;

    this.damageReportingService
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
          this.RepairModeCodeDataList = [];
        },
      });
  }
  /// All Dropdown Data /////
  /// Location Code /////
  fillLocationCodeDependent(selectedItem: any) {
    Object.keys(this.damageForm.controls).forEach((key) => {
      if (key !== "LocationCode") {
        this.damageForm.get(key)?.reset();
      }
    });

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

    // this.addLocationModePair();
    this.locModeNewPair.locationCode = this.damageForm.value.LocationCode;
  }

  /// Repair Mode Code /////
  SetOnReapirModeCodeChange(selectedItem: any) {
    this.itemDataObject.RepairSetItemId = selectedItem.Id;

    this.formSelectionData.RepairSetItemId = selectedItem.Id;
    this.formSelectionData.repairModeCodes = selectedItem.ModeCode;
    this.formSelectionData.RepairModeCodedesc = selectedItem.Description;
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
    this.repairSetItemDetails();
    this.getComponentCodeList();

    //this.addLocationModePair();
    this.locModeNewPair.modeCode = this.formSelectionData.repairModeCodes;
  }

  /// Component Code /////
  fillComponentCodeDependent(selectedItem: any) {
    this.formSelectionData.componentCodeName = selectedItem.Code;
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
  fillEstimateDoneBy(event: Event) {
    const selectedId = (event.target as HTMLSelectElement).value;
    this.estimageDoneByFlag = true;
    // 1. Update local tracking object
    this.formSelectionData.estimateDoneById = selectedId;

    // ✅ 2. Update the reactive form control
    this.damageForm.get("EstimateDoneBy")?.setValue(selectedId);
    this.damageForm.get("EstimateDoneBy")?.markAsTouched();
    this.damageForm.get("EstimateDoneBy")?.updateValueAndValidity();

    // Optional: re-fetch estimate done by list
    // this.damageReportingService
    //   .getEstimateDoneBy()
    //   .subscribe((response: any) => {
    //     console.log("Response:", response);
    //     this.estimateDoneBy = response;
    //   });
  }

  getEstimateDoneBy() {
    this.damageReportingService
      .getEstimateDoneBy()
      .subscribe((response: any) => {
        this.estimateDoneBy = response;
        this.damageForm.patchValue({ EstimateDoneBy: Number() });

        console.log(this.damageForm);
      });
  }

  ChargeCalculation() {
    const materialCharges =
      this.estimateForm.get("MaterialRate")?.value *
      this.estimateForm.get("LabourHrs")?.value;
    const totalCharges =
      this.estimateForm.get("LabourValue")?.value + materialCharges;
    this.estimateForm.get("TotalValue")?.setValue(totalCharges);
  }

  ////  Material Rate and labour rate api ////
  repairSetItemDetails() {
    const headersObj: { [key: string]: string } = {};
    headersObj["OperatorId"] = this.receivedData?.OperatorID.toString() || "";
    headersObj["SizeTypeID"] = String(this.containerData?.SizeTypeID || 0);
    headersObj["RepairModeCode"] = this.formSelectionData.repairModeCodes || "";
    headersObj["EstimateId"] = String(this.containerData?.ID || "");
    headersObj["MFgId"] = this.containerData?.MfgId || "";
    headersObj["SiteId"] = "4";
    this.damageReportingService
      .getRepairSetItemDetails(headersObj)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          console.log("RepairSetItemDetails:", data);
          this.RepairSetItemDetailsData = data;
          this.sharedService.setRepairSetItemDetailsData(
            this.RepairSetItemDetailsData
          );
          if (data && data.length > 0) {
            const firstItem = data[0];

            const labourCharges = firstItem.LabourRate * firstItem.ManHours;
            const totalCharges = labourCharges + firstItem.MaterialRate;

            this.formSelectionData.LabourCharges = labourCharges || 0;
            this.formSelectionData.materialRate = firstItem.MaterialRate || 0;
            this.formSelectionData.labourHrs = firstItem.ManHours || 0;
            this.formSelectionData.labourRate = firstItem.LabourRate || 0;

            this.formSelectionData.totalValue = totalCharges || 0;
            this.damageReportingMax = firstItem.MaxQty || 0;
            this.damageForm.get("Max")?.setValue(this.damageReportingMax);

            //console.log("this.formSelectionData.LabourCharges",this.formSelectionData.LabourCharges)
            // const materialCharges = this.estimateForm.get('MaterialRate')?.value * this.estimateForm.get('LabourHrs')?.value;
            // const totalCharges = this.estimateForm.get('LabourValue')?.value + materialCharges;
            // this.estimateForm.get('TotalValue')?.setValue(totalCharges);
          }
        },
        error: (error) => {
          //console.error("Error fetching repair set item details:", error);
        },
      });
  }

  getComponentCodeList() {
    let SiteID: number = 4;
    let LocationCode: string = this.formSelectionData.locationCodeName;
    let ComponentCode: string = this.formSelectionData.compCode;
    this.damageReportingService
      .GetComponentCode(SiteID, LocationCode, ComponentCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe((response: any) => {
        //console.log("Response:", response);
        this.ComponentCodeList = response;
      });
  }
  //// Grid Data ////
  addGridData2() {
    if (this.damageForm.invalid) {
      this.damageForm.markAllAsTouched(); // optional: show validation errors
      return;
    }

    const pendingItems = this.estimateForm.get(
      "PendingEstimationCompletion"
    ) as FormArray;

    this.formSelectionData = {
      ...this.formSelectionData,
      ...(this.parts || {}),
      partNumberName1: this.parts[0]?.partDtlNo?.toString() || "",
      partNumberName2: this.parts[1]?.partDtlNo?.toString() || "",
      partNumberName3: this.parts[2]?.partDtlNo?.toString() || "",
      partNumberName4: this.parts[3]?.partDtlNo?.toString() || "",
      partNumberName5: this.parts[4]?.partDtlNo?.toString() || "",
      qty: this.parts[0]?.Qty || 0,
      maxQty: this.parts[0]?.MaxQty || 0,
      uomName: this.parts[0]?.PartUOMID || "",
      labourRate: this.formSelectionData.LabourCharges || 0,
      materialRate: this.formSelectionData.materialRate || 0,
      labourHrs: this.formSelectionData.labourHrs || 0,
      materialValue: this.formSelectionData.materialValue || 0,
      labourValue: this.formSelectionData.labourValue || 0,
      totalValue: this.formSelectionData.totalValue || 0,
      length: this.damageForm.value.Length || 0,
      height: this.damageForm.value.Height || 0,
      width: this.damageForm.value.Width || 0,
    };

    let partsDatas = this.parts
      .filter((part) => part && part.partNo)
      .map((part) => ({
        partNo: String(part.partNo || ""),
        Qty: part.Qty || 0,
        PartUOMID: Number(part.PartUOMID) || 0,
      }));

    let partsData = this.parts.map((part) => ({
      partNo: String(part.partNo || ""),
      Qty: Number(part.Qty) || 0,
      PartUOMID: Number(part.PartUOMID) || 0,
    }));

    while (partsData.length < 5) {
      partsData.push({
        partNo: "",
        Qty: 0,
        PartUOMID: 0,
      });
    }

    const newItem = this.fb.group({
      ...this.formSelectionData,
      Height: [this.damageForm.value.Height || 0],
      Width: [this.damageForm.value.Width || 0],
      Length: [this.damageForm.value.Length || 0],
      Parts: this.fb.array([]),
    });

    pendingItems.push(newItem);

    const gridDataSave = {
      formData: this.formSelectionData,
    };

    this.sharedService.clearGridData();
    this.damageReportingMessage = "Damage Estimation added successfully.";
    setTimeout(() => {
      this.damageReportingMessage = "";
    }, 1000);
    this.sharedService.setGridData(gridDataSave);
    this.damageForm.reset({
      Max: 0,
      Height: 0,
      Width: 0,
      Length: 0,
    });

    if (this.parts.length > 0) {
      this.parts = [];
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  submit2(event: string) {
    // Check if any row has invalid quantity (Qty > Max)
    if (this.estimationListRef?.hasInvalidQuantity()) {
      this.sharedService2.setStatusMessage(
        "Cannot submit: Some quantities exceed their maximum values. Please correct the quantities first.",
        "error"
      );
      return;
    }

    const estimateDoneControl = this.damageForm.get("EstimateDoneBy");

    // Step 1: Add required validator (if not already added)
    if (estimateDoneControl) {
      estimateDoneControl.setValidators([Validators.required]);
      estimateDoneControl.updateValueAndValidity();
    }

    // Step 2: Check if field is invalid
    if (estimateDoneControl?.invalid) {
      estimateDoneControl.markAsTouched(); // This will trigger validation error messages in the UI
      return;
    }
    this.estimateType = event;
    this.sharedService.getEstimationData().subscribe((data) => {
      if (data) {
        this.pendingEstimationNewData = Array.isArray(data) ? data : [data];
        console.log("Received estimate data:", this.pendingEstimationNewData);
      }
    });

    this.sharedService.getPartData().subscribe((data) => {
      if (data) {
        this.parts = Array.isArray(data) ? data : [data];
        console.log("Received parts data:", this.parts);
      }
    });

    const partsData = this.parts
      .filter((part) => part && part.partDtlNo)
      .map((part) => ({
        PartNo: part.partDtlNo || "",
        Qty: Math.min(part.Qty || 0, part.MaxQty || 0),
        PartUOMID: Number(part.PartUOMID) || 0,
      }));

    // Ensure we have exactly 5 parts entries
    while (partsData.length < 5) {
      partsData.push({
        PartNo: "",
        Qty: 0,
        PartUOMID: 0,
      });
    }

    if (this.damageForm.value) {
      let formData = this.formSelectionData;
      const mainFormData = this.damageForm.value;

      // Create the final payload
      const finalPayload = {
        GeoId: 4,
        EstimateId: this.receivedData?.IsStandAlone
          ? Number(this.containerData?.ID) || 0
          : Number(this.receivedData?.EstimationID) || 0,
        EstimateNo: String(this.receivedData?.EstimateNo || ""),
        EstimateDoneBy: String(this.formSelectionData?.estimateDoneById || "4"),
        CSCPlateNo: String(
          this.containerData?.CSCPlateNo || "" || this.receivedData?.CSCPlateNo
        ),
        ManfMonthYr: String(
          this.containerData?.ContMfgYr || "" || this.receivedData?.ManfMonthYr
        ),
        ContPayLoad:
          Number(
            this.containerData?.ContPayload ||
              "" ||
              this.receivedData?.ContPayLoad
          ) || 0,
        ContTareWt:
          Number(
            this.containerData?.ContTareWeight ||
              "" ||
              this.receivedData?.ContTareWt
          ) || 0,
        ACEPNo: String(
          this.containerData?.ACEPNo || "" || this.receivedData?.ACEPNo
        ),
        CompleteUpdate: this.estimateType,
        ESTSTATUSTYPE: "A",
        CrtBy: "admin",
        MfgId: String(
          this.containerData?.MfgId || "" || this.receivedData?.MfgId
        ),
        DMCurrencyId: 34,
        SiteID: 4,
        MFgName: String(
          this.containerData?.MfgName || "" || this.receivedData?.MFgName
        ),
        Comments: String(this.containerData?.Comments || ""),
        PendingEstimationCompletion: this.pendingEstimationNewData.map(
          (item: PendingEstimation, index: number) => ({
            EstimateId: this.receivedData?.IsStandAlone
              ? Number(this.containerData?.ID) || 0
              : Number(this.receivedData?.EstimationID) || 0,
            EstimateDtlID: index === 0 ? Number(item?.EstimateDtlID) || 0 : 0,
            RepairSetItemId:
              Number(item?.RepairSetItemId) ||
              this.estimationCompletionData[0]?.RepairSetItemId ||
              0,
            RepairModeCode: String(item?.RepairModeCode || ""),
            RepairModeCodedesc: String(item?.RepairModeCodedesc || ""),
            LocationCode: String(item?.LocationCode || ""),
            CompCode: String(item?.CompCode || ""),
            RP1: String(item?.RP1 || ""),
            RP2: String(item?.RP2 || ""),
            Qty: Number(mainFormData?.Qty) || 0,
            Max: String(this.damageReportingMax || "0"),
            Responsible: String(
              this.formSelectionData?.responsibleCode || item?.Responsible
            ),
            Comments: String(mainFormData?.Comments || ""),
            MaterialRate: Number(item?.MaterialRate) || 0,
            LabourHrs: Number(item?.LabourHrs) || 0,
            LabourValue: Number(item?.LabourValue) || 0,
            // LabourRate: Number(item?.LabourRate) || 0,
            MaterialValue: Number(item?.MaterialValue) || 0,
            TotalValue: Number(item?.TotalValue) || 0,
            LabourCharges: Number(item?.LabourCharges) || 0,
            EstimateDoneBy: String(
              this.formSelectionData?.estimateDoneById || ""
            ),
            Length: Number(item?.Length) || 0,
            Width: Number(item?.Width) || 0,
            Height: Number(item?.Height) || 0,
            UOMID: Number(item?.UOMID) || 0,
            Part1UOMID: Number(item?.Part1UOMID) || 0,
            Part2UOMID: Number(item?.Part2UOMID) || 0,
            Part3UOMID: Number(item?.Part3UOMID) || 0,
            Part4UOMID: Number(item?.Part4UOMID) || 0,
            Part5UOMID: Number(item?.Part5UOMID) || 0,
            PQt1: Number(item?.PQt1) || 0,
            PQt2: Number(item?.PQt2) || 0,
            PQt3: Number(item?.PQt3) || 0,
            PQt4: Number(item?.PQt4) || 0,
            PQt5: Number(item?.PQt5) || 0,
            Parts: partsData,
          })
        ),
      };

      console.log("finalPayload", finalPayload);

      // Call the API service
      this.damageReportingService
        .submitEstimate(finalPayload)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (response) => {
            console.log("Estimate submitted successfully:", response);
            this.damageReportingMessage = response.messages[0].description;
            setTimeout(() => {
              this.damageReportingMessage = "";
            }, 1000);
            if (event === "C") {
              this.submitted.emit();
            } else if (event === "U") {
              this.sharedDataService.setSuccessMessage(
                "Damage Estimation updated successfully."
              );
              this.isPrintEnabled = true;
            }
          },
          error: (error) => {
            console.error("Error submitting estimate:", error);
          },
        });
    }
  }

  deleteEstimate() {
    this.route.queryParams.subscribe((params) => {
      this.EstimationID = params["id"];
    });
    const SiteID = 4; // TODO
    const CrtBy = Number(this.userCrtBy); // TODO
    const EstimateID = Number(this.EstimationID);
    const EstimateStatus = "D";
    this.damageReportingService
      .deleteEstimate(EstimateID, SiteID, CrtBy, EstimateStatus)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const message = response.description || "Deleted Successfully.";
          const type = response.type === "ERROR" ? "error" : "error";
          this.sharedService2.setStatusMessage(message, type);
          this.router.navigate(["/container"]);
        },
        error: (error) => {
          const message = error?.error?.description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
        },
      });
  }

  downloadEstimate() {
    this.loading = true;
    this.route.queryParams.subscribe((params) => {
      this.EstimationID = params["id"];
    });
    const estimateId = Number(this.EstimationID);
    const siteId = 4;

    this.damageReportingService.printEstimate(estimateId, siteId);
    this.loading = false;
  }

  showDeleteConfirmation(): void {
    this.pendingDelete = true;
  }

  confirmDoNotRepair(): void {
    this.pendingDelete = false;
    this.deleteEstimate();
  }

  cancelDoNotRepair(): void {
    this.pendingDelete = false;
  }

  get canPrint(): boolean {
    // allow print when submitted (A) OR when your existing flag allows it
    return this.isSubmitted || this.isPrintEnabled;
  }

  getScreenEstimateStatus() {
    if (!this.EstimationID) return;

    this.containerService
      .getScreenEstimateStatus(this.EstimationID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          const status = (
            data?.DashboardStatus ??
            data?.Status ??
            data?.status ??
            (Array.isArray(data) && data[0]?.DashboardStatus) ??
            (Array.isArray(data) && data[0]?.Status) ??
            (Array.isArray(data) && data[0]?.status) ??
            ""
          )
            .toString()
            .toUpperCase();

          this.isSubmitted = status === "A";
        },
        error: () => {
          this.isSubmitted = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
