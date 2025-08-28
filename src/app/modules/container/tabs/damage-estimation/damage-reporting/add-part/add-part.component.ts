import {
  Component,
  EventEmitter,
  Injector,
  Input,
  Output,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LogClass } from "../../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { AddPartService } from "../service/Add-Part.service";
import {
  PartCodeService,
  SharedService,
} from "../service/Estimation-DataShare.service";
import {
  MaxQtyData,
  PartNumberUOMData,
  PartTypeData,
} from "../../models/damage-reporting.interface";
import { CommonModule, NgFor } from "@angular/common";
import { catchError, finalize } from "rxjs/operators";
import { SearchableDropdownComponent } from "../../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ReactiveFormsModule } from "@angular/forms";
import { Part } from "../../models/damage-reporting.interface";
import { DamageReportingService } from "../service/damage-reporting.service";
import { CheckPartCodeService } from "../../../../services/checkPartCode.service";

export interface RepairSetItem {
  GeoId: number;
  OperatorId: number;
  RepairSetItemId: number;
  PartNo: string;
  ErrorMsg: string;
}

@LogClass()
@Component({
  selector: "app-add-part",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SearchableDropdownComponent,
    ReactiveFormsModule,
  ],
  templateUrl: "./add-part.component.html",
  styleUrl: "./add-part.component.css",
})
export class AddPartComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  @Input() partIndex!: number;
  @Output() partData = new EventEmitter<any>();
  @Output() onRemovePart = new EventEmitter<number>(); // New output for removing parts
  @Output() allPartsData = new EventEmitter<any>(); // New output for all parts combined
  @Input() itemData!: RepairSetItem;
  @Input() readOnly: boolean = false;

  private destroy$ = new Subject<void>();
  PartCodeList: PartTypeData[] = [];
  receivedData: any;
  MaxQty: MaxQtyData[] = [];
  PartNumberUOMList: PartNumberUOMData[] = [];
  maxQty: number = 0;
  isMaxQtyDisabled: boolean = true;
  isLoading: boolean = false;
  errorMessage: string = "";
  partForm: FormGroup;
  partDtlNo: string = "";
  parts: Part[] = [];
  errorMsg: string = "";
  partsCodeArray: string[] = [];

  // Static property to store all parts data across all component instances
  static allPartsCollection: { [key: number]: any } = {};

  constructor(
    public inject: Injector,
    private addPartService: AddPartService,
    private partCodeSharedService: PartCodeService,
    private fb: FormBuilder,
    public damageReportingService: DamageReportingService,
    public SharedService: SharedService,
    private partCodeServ: CheckPartCodeService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.partCodeServ.getData().subscribe((res) => {
      this.partsCodeArray = res;
    });

    //  console.log('partsCodeArray', this.partsCodeArray)

    this.getSharedData();

    console.log("item data..", this.itemData);

    this.getSharedData();
    this.getPartCode();
    this.getPartUOM();
    this.initForm();
    // this.setupFormSubscription();
  }

  private initForm() {
    this.partForm = this.fb.group({
      partNo: ["", Validators.required],
      Qty: [0, [Validators.required, Validators.min(0)]],
      MaxQty: [0],
      PartUOMID: ["", Validators.required],
      comments: [""],
    });

    this.partForm.get("Qty")?.setValidators([
      Validators.required,
      Validators.min(0),
      (control) => {
        const max = this.partForm.get("MaxQty")?.value || 0;
        const qty = control.value || 0;
        return qty > max ? { maxExceeded: true } : null;
      },
    ]);

    // Subscribe to Qty changes to validate against Max
    this.partForm.get("Qty")?.valueChanges.subscribe((qty) => {
      const max = this.partForm.get("MaxQty")?.value || 0;
      if (qty > max) {
        this.partForm.get("Qty")?.setValue(max);
      }
    });
  }
  getFormData() {
    return this.partForm.valid ? this.partForm.value : null;
  }

  private setupFormSubscription() {
    // Subscribe to partNo changes
    this.partForm
      .get("partNo")
      ?.valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((value) => {
        if (value) {
          const selectedPart = this.PartCodeList.find(
            (part) => part.partNo === value
          );
          if (selectedPart) {
            this.GetMaxQty(selectedPart);
          }
        }
      });

    // Subscribe to all form changes to auto-save data
    this.partForm.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.autoSavePartData();
    });
  }

  getSharedData() {
    this.partCodeSharedService.sharedData$
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.receivedData = data;
          if (data) {
            this.getPartCode();
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getSharedData"
          );
        },
      });
  }

  getPartCode() {
    if (!this.receivedData?.OperatorId) {
      this.PartCodeList = [];
      return;
    }

    let siteID: number = 4;
    let MfgID: string = "";
    let OperatorID: number = this.receivedData?.OperatorId;
    let RepairModeCode: string = this.receivedData?.RepairModeCode;
    let RepairModeCodedesc: string = this.receivedData?.RepairModeCodedesc;

    this.addPartService
      .getPartCode(siteID, OperatorID, MfgID, RepairModeCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          const partNoIndex = this.partIndex + 1;
          const partNoKey = `partNo${partNoIndex}`;
          const partIdKey = `partId${partNoIndex}`;

          const result = data.map((item: { [x: string]: any }) => {
            return {
              partNo: item[partNoKey],
              partId: item[partIdKey],
            };
          });

          this.PartCodeList = result || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getPartCode"
          );
          this.PartCodeList = [];
        },
      });
  }

  getPartUOM() {
    this.addPartService
      .getPartNumberUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.PartNumberUOMList = data || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getPartUOM"
          );
          this.PartNumberUOMList = [];
        },
      });
  }

  onPartNoSelected(selected: any) {
    const selectedPartNo = selected?.partNo || ""; // assuming selected object has `partNo`

    if (this.partsCodeArray.includes(selectedPartNo)) {
      this.errorMsg = "This part is already used.";
      this.partForm.get("partNo")?.reset(); // reset the select control
    } else {
      this.errorMsg = ""; // clear error if new
      // optionally: add to `allParts` if needed
    }
  }

  GetMaxQty(selectedItem: any) {
    this.onPartNoSelected(selectedItem);
    this.itemData.PartNo = selectedItem?.partId.toString();
    this.checkPartMapped();

    this.isLoading = true;
    this.errorMessage = "";
    const partDtlId: number = selectedItem?.partId;
    this.partDtlNo = selectedItem?.partNo;

    if (!partDtlId) {
      this.isLoading = false;
      this.maxQty = 0;
      this.isMaxQtyDisabled = true;
      return;
    }

    this.addPartService
      .getMaxQty(partDtlId)
      .pipe(
        takeUntil(this.destroy$),
        catchError((error) => {
          this.errorMessage =
            "Failed to load maximum quantity. Please try again.";
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "GetMaxQty"
          );
          this.maxQty = 0;
          this.isMaxQtyDisabled = true;
          throw error;
        }),
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (data: any) => {
          this.MaxQty = data || [];
          if (data && data.length > 0) {
            const firstItem = this.MaxQty[0];
            this.maxQty = firstItem.MaxQty;
            this.isMaxQtyDisabled = false;
            // Update the form with max qty
            this.partForm.patchValue({ MaxQty: this.maxQty });
          } else {
            this.maxQty = 0;
            this.isMaxQtyDisabled = true;
          }
        },
      });
  }

  checkPartMapped(): boolean {
    this.errorMsg = "";
    this.addPartService.getMappedStockPart(this.itemData).subscribe({
      next: (res: any) => {
        console.log("Response:", res);
        if (res.type === "ERROR") {
          this.errorMsg = "Map partcodes to inventory partnumbers";
          this.partForm.get("partNo")?.reset();
        }
      },
      error: (err) => {
        console.error("Error:", err);
      },
    });

    return true;
  }

  // Auto-save part data whenever form changes
  private autoSavePartData() {
    if (this.partForm.valid) {
      const formValues = this.partForm.getRawValue();
      const partData = {
        partIndex: this.partIndex,
        partNo: formValues.partNo,
        Qty: formValues.Qty,
        MaxQty: formValues.MaxQty,
        PartUOMID: formValues.PartUOMID,
        comments: formValues.comments,
        partDtlNo: this.partDtlNo,
      };

      // Store in static collection
      AddPartComponent.allPartsCollection[this.partIndex] = partData;

      // Emit individual part data
      this.partData.emit(partData);

      // Send to service
      this.SharedService.setPartData(partData);
    }
  }

  // Manual save when clicking the + button
  allDataGet() {
    if (this.partForm.valid) {
      const formValues = this.partForm.getRawValue();
      const partData = {
        partIndex: this.partIndex,
        partNo: formValues.partNo,
        Qty: formValues.Qty,
        MaxQty: formValues.MaxQty,
        PartUOMID: formValues.PartUOMID,
        comments: formValues.comments,
        partDtlNo: this.partDtlNo,
      };

      // Store in static collection
      AddPartComponent.allPartsCollection[this.partIndex] = partData;

      // Emit individual part data
      this.partData.emit(partData);

      // Emit all parts data as single object
      this.emitAllPartsData();

      // Send to service
      this.SharedService.setPartData(partData);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.partForm.controls).forEach((key) => {
        this.partForm.get(key)?.markAsTouched();
      });
    }
  }

  // Get all parts data as single object
  private emitAllPartsData() {
    const allPartsAsObject = {
      totalParts: Object.keys(AddPartComponent.allPartsCollection).length,
      parts: AddPartComponent.allPartsCollection,
      // Flatten all parts into single level object
      flattenedParts: this.getFlattenedPartsData(),
      // Array format
      partsArray: Object.values(AddPartComponent.allPartsCollection),
    };

    this.allPartsData.emit(allPartsAsObject);
  }

  // Get flattened parts data (all fields in one object)
  private getFlattenedPartsData() {
    const flattened: any = {};

    Object.entries(AddPartComponent.allPartsCollection).forEach(
      ([index, partData]: [string, any]) => {
        const partNum = parseInt(index) + 1;
        flattened[`part${partNum}_partNo`] = partData.partNo;
        flattened[`part${partNum}_Qty`] = partData.Qty;
        flattened[`part${partNum}_MaxQty`] = partData.MaxQty;
        flattened[`part${partNum}_PartUOMID`] = partData.PartUOMID;
        flattened[`part${partNum}_comments`] = partData.comments;
        flattened[`part${partNum}_partDtlNo`] = partData.partDtlNo;
      }
    );

    return flattened;
  }

  // Remove part from collection
  removePart() {
    delete AddPartComponent.allPartsCollection[this.partIndex];
    this.onRemovePart.emit(this.partIndex);
  }

  // Static method to get all parts data from any component
  static getAllPartsData() {
    return {
      totalParts: Object.keys(AddPartComponent.allPartsCollection).length,
      parts: AddPartComponent.allPartsCollection,
      partsArray: Object.values(AddPartComponent.allPartsCollection),
    };
  }

  // Static method to clear all parts data
  static clearAllPartsData() {
    AddPartComponent.allPartsCollection = {};
  }

  // Get current part data
  getCurrentPartData() {
    return AddPartComponent.allPartsCollection[this.partIndex] || null;
  }

  // Check if form is valid
  isFormValid(): boolean {
    return this.partForm.valid;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  resetForm() {
    this.partForm.reset();
  }
}
