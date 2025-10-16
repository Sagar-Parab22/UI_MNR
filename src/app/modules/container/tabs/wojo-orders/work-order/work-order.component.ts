import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs";
import {
  Estimate,
  JobOrderDetail,
  RepairItem,
} from "../models/model.interface";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Router, ActivatedRoute } from "@angular/router";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { DamageReportingService } from "../../damage-estimation/damage-reporting/service/damage-reporting.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { WojoOrdersComponent } from "../wojo-orders.component";
import { UserUtil } from "../../../../../shared/utils/userDetails.utils";
import { ContainerService } from "../../../services/container.service";
import { ConsumedIssuance } from "../../closure/models/model.interface";
import { QuantityValidationService } from "../../../../../shared/service/quantity-validation.service";

@Component({
  selector: "app-work-order",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzIconModule,
    FormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./work-order.component.html",
  styleUrl: "./work-order.component.css",
})
export class WorkOrderComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  repairItem: JobOrderDetail[] = [];
  WorkOrderForm!: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  workOrder: any = {};
  siteID: number = 4;
  EstimationID: number = 0;
  yourValue = 0;
  maxValue = 10;
  @Output() dataSent = new EventEmitter<string>();
  selectedForemanId: string = "";
  WorkOrderDataView = FormGroup;
  estimateId!: number;
  StaffIdValue: any;
  confirmationMessage = "";
  pendingConfirmation = false;
  EstimateID!: number;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  confirmationAction: "deleteWorkOrder" | "printAfterUpdate" | null = null;
  confirmationCallback: ((confirmed: boolean) => void) | null = null;
  @Output() submitted = new EventEmitter<void>();
  private sharedService2 = inject(SharedDataService2);
  consumedIssuance: ConsumedIssuance[] = [];
  userCrtBy: any;
  DashboardStatus: any = "";

  constructor(
    public inject: Injector,
    private router: Router,
    private route: ActivatedRoute,
    public workJobOrderService: WorkJobOrderService,
    private damageReportingService: DamageReportingService,
    public act: WojoOrdersComponent,
    public containerService: ContainerService,
    private quantityValidationService: QuantityValidationService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userCrtBy = userDetails.ID;
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.estimateId = params["id"];
      });

    this.containerService.getScreenEstimateStatus(this.estimateId).subscribe({
      next: (res) => {
        this.DashboardStatus = (res?.DashboardStatus || res || "").trim();
      },
      error: (err) => console.error(err),
    });

    this.initializeForm();
    this.getWorkOrderData();
    this.getForeManData();
    this.getSpDetails();
    console.log("this.repairItem getspdetails:", this.repairItem);

    this.sharedService2.statusMessage$
      .pipe(takeUntil(this.destroy$))
      .subscribe((message) => {
        this.statusMessage = message;
      });

    this.sharedService2.statusType$
      .pipe(takeUntil(this.destroy$))
      .subscribe((type) => {
        this.statusType = type;
      });

    this.sharedService2.refresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.getWorkOrderData();
      });

    this.IsEstimateApproved();
  }

  initializeForm(): void {
    this.WorkOrderForm = this.fb.group({
      EstimateID: [null],
      ContainerNo: [""],
      OPR: [""],
      ISOSzType: [""],
      Number: [""],
      LongName: [""],
      EstimateStatus: [""],
      Code: [""],
      DIMValue: [""],
      OperatorSizeType: [""],
      EIRNo: [""],
      InFlowDt: [""],
      CSCPlateNo: [""],
      ContMfgYear: [""],
      ContPayload: [0],
      ContTareWeight: [0],
      ACEPNo: [""],
      RepairStaffName: [""],
      EstimateCompletedOn: [""],
      EstimationSentByName: [""],
      SentOn: [""],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      TotalCharges: [0],
      ApprovedByName: [""],
      ApprovedTime: [""],
      CrtByTokenID: [UserUtil.getUserDetailID()],
      EstimateCreatedDate: [""],
      EDILogCreatedDate: [""],
      Name: [""],
      OperatorId: [null],
      ISOSizeTypeId: [null],
      ModeCodeDescription: [""],
      selectedForemanId: ["", [Validators.required]],
      IssuanceQuantity: [0, [Validators.min(0)]],
      IssuanceRemark: [""],
      IsEditable: [false],
      repairItems: this.fb.array([]),
    });

    // Real-time validation for IssuanceQuantity (form-level, not per item)
    this.WorkOrderForm.get("IssuanceQuantity")?.valueChanges.subscribe(
      (value) => {
        const issuanceQty = Number(value) || 0;
        if (issuanceQty < 0) {
          this.WorkOrderForm.get("IssuanceQuantity")?.setValue(0);
          this.sharedService2.setStatusMessage(
            "Issuance Quantity cannot be negative",
            "error"
          );
        }
      }
    );
  }

  // ========== Utility Methods ==========
  // Add this method so the template can use trackBy for repair items' ngFor.
  trackByIndex(index: number, item: any): number {
    return index;
  }
  createRepairItemFormGroup(item: any): FormGroup {
    return this.fb.group({
      Mode: [item.Mode || ""],
      Code: [item.Code || ""],
      PartCode: [item.PartCode || ""],
      PartDescription: [item.PartDescription || ""],
      Description: [item.Description || ""],
      IsRefrigerant: [item.IsRefrigerant || false],
      MaxQty: [item.MaxQty || 0],
      IssuanceQuantity: [item.IssuanceQuantity || 0, [Validators.min(0)]],
      ConsumedQuantity: [item.ConsumedQuantity || 0],
      IssuanceRemark: [item.IssuanceRemark || ""],
      IsEditable: [item.IsEditable || false],
      ID: [item.ID || 0],
    });
  }

  populateRepairItemsFormArray(): void {
    const repairItemsArray = this.WorkOrderForm.get("repairItems") as FormArray;
    repairItemsArray.clear();
    console.log("this.repairItem:", this.repairItem);
    console.log("this.repairItemsArray:", this.repairItemsArray);
    this.repairItem.forEach((item, index) => {
      const control = this.createRepairItemFormGroup(item);
      repairItemsArray.push(control);

      if (!item.IsEditable) {
        control.get("IssuanceQuantity")?.disable();
        control.get("IssuanceRemark")?.disable();
      } else {
        control.get("IssuanceQuantity")?.enable();
        control.get("IssuanceRemark")?.enable();
      }
    });

    console.log("repairItemsArray  populate :", repairItemsArray);
  }

  getRepairItemControl(index: number, controlName: string) {
    const repairItemsArray = this.WorkOrderForm.get("repairItems") as FormArray;
    return repairItemsArray.at(index)?.get(controlName);
  }

  get repairItemsArray(): FormArray {
    return this.WorkOrderForm.get("repairItems") as FormArray;
  }

  syncFormDataWithRepairItems(): void {
    // const repairItemsArray = this.WorkOrderForm.get("repairItems") as FormArray;
    // this.repairItem.forEach((item, index) => {
    //   if (repairItemsArray.at(index)) {
    //     const formGroup = repairItemsArray.at(index) as FormGroup;
    //     item.IssuanceQuantity = formGroup.get("IssuanceQuantity")?.value || 0;
    //     item.IssuanceRemark = formGroup.get("IssuanceRemark")?.value || "";
    //   }
    // });
  }

  validateValue(item: any, index?: number): void {
    if (index !== undefined) {
      const repairItemsArray = this.WorkOrderForm.get(
        "repairItems"
      ) as FormArray;
      const formGroup = repairItemsArray.at(index) as FormGroup;
      const issuanceQtyControl = formGroup.get("IssuanceQuantity");
      if (issuanceQtyControl) {
        const value = issuanceQtyControl.value;
        if (value > item.MaxQty) {
          issuanceQtyControl.setValue(item.MaxQty);
          this.sharedService2.setStatusMessage(
            "Issuance quantity cannot exceed reserved quantity",
            "error"
          );
        }
        if (value < 0) {
          issuanceQtyControl.setValue(0);
          this.sharedService2.setStatusMessage(
            "Issuance quantity cannot be negative",
            "error"
          );
        }
      }
    } else {
      // Legacy fallback (for arrays not in reactive forms)
      if (item.issuanceQty > item.reservedQty) {
        item.issuanceQty = item.reservedQty;
      }
      if (item.issuanceQty < 0) {
        item.issuanceQty = 0;
      }
    }
  }

  checkFormValidation(): boolean {
    // Debugging info (optional - can remove for prod)
    const selectedForemanId = this.WorkOrderForm.get("selectedForemanId");
    const repairItemsArray = this.WorkOrderForm.get("repairItems") as FormArray;
    let hasErrors = false;
    for (let i = 0; i < repairItemsArray.length; i++) {
      const itemGroup = repairItemsArray.at(i) as FormGroup;
      const issuanceQty = itemGroup.get("IssuanceQuantity");
      if (issuanceQty?.invalid) {
        hasErrors = true;
      }
    }
    if (selectedForemanId?.invalid) {
      hasErrors = true;
    }
    return !hasErrors;
  }

  private getWorkOrderData(): void {
    this.workJobOrderService.getWorkOrderData();
  }

  hasIssuanceQuantity(): boolean {
    return this.repairItem.some((row) => {
      const max = row.MaxQty || 0;
      const qty = this.WorkOrderForm.get("IssuanceQuantity")?.value || 0;
      return qty > max;
    });
  }

  showDeleteConfirmation(): void {
    this.pendingConfirmation = true;
    this.confirmationAction = "deleteWorkOrder";
    this.confirmationMessage =
      "Are you sure you want to delete the Work Order?";
  }

  print(): void {
    this.pendingConfirmation = true;
    this.confirmationAction = "printAfterUpdate";
    this.confirmationMessage = "Do you want to print the Work Order?";
  }

  confirmAction(): void {
    this.pendingConfirmation = false;
    if (this.confirmationAction === "deleteWorkOrder") {
      this.deleteWorkOrder();
    } else if (this.confirmationAction === "printAfterUpdate") {
      this.printEstimate();
      this.submitted.emit();
    }

    this.confirmationAction = null;

    if (this.confirmationCallback) {
      this.confirmationCallback(true);
      this.confirmationCallback = null;
    }
  }

  cancelAction(): void {
    this.pendingConfirmation = false;
    if (this.confirmationCallback) {
      this.confirmationCallback(false);
      this.confirmationCallback = null;
    }
    this.confirmationAction = null;
  }

  updateWorkOrderData(): void {
    if (this.hasIssuanceQuantity()) {
      this.sharedService2.setStatusMessage(
        "Cannot update: Some issuance quantities exceed their maximum values. Please correct the quantities first.",
        "error"
      );
      return;
    }
    if (!this.checkFormValidation()) {
      this.WorkOrderForm.markAllAsTouched();
      const selectedForemanId = this.WorkOrderForm.get("selectedForemanId");
      if (selectedForemanId?.invalid) {
        this.sharedService2.setStatusMessage(
          "Please select a Foreman to assign the job order.",
          "error"
        );
        return;
      }

      const repairItemsArray = this.WorkOrderForm.get(
        "repairItems"
      ) as FormArray;
      for (let i = 0; i < repairItemsArray.length; i++) {
        const itemGroup = repairItemsArray.at(i) as FormGroup;
        const issuanceQty = itemGroup.get("IssuanceQuantity");
        if (issuanceQty?.invalid) {
          this.sharedService2.setStatusMessage(
            "Please correct the issuance quantities. All quantities must be 0 or greater.",
            "error"
          );
          return;
        }
      }

      this.sharedService2.setStatusMessage(
        "Please correct the form errors before submitting.",
        "error"
      );
      return;
    }
    const data = {
      GeoId: 4,
      EstimateID: this.estimateId,
      StaffId: this.StaffIdValue,
      CrtBy: Number(this.userCrtBy),
    };
    this.workJobOrderService.updatejoborder(data).subscribe({
      next: (res) => {
        this.print();
        this.pendingConfirmation = true;

        this.confirmationCallback = (confirmed: boolean) => {
          if (!confirmed) {
            this.act.completeStep();
          }
        };
        this.containerService
          .addScreenEstimateStatus({
            estimateId: this.estimateId,
            screenName: "Closure",
            userId: Number(this.userCrtBy),
            siteId: 4,
          })
          .subscribe({
            next: (data) => {
              console.log("data", data);
            },
          });
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "updateJobOrder"
        );
        this.sharedService2.setStatusMessage(
          "Error updating work order. Please try again.",
          "error"
        );
      },
    });
  }

  printEstimate(): void {
    this.route.queryParams.subscribe((params) => {
      this.EstimateID = params["id"];
    });
    const estimateId = Number(this.EstimateID);
    const siteId = 4;

    this.damageReportingService.printWorkOrder(estimateId, siteId);
  }

  deleteWorkOrder(): void {
    this.workJobOrderService.deleteWorkOrderData();
  }

  getSpDetails(): void {
    this.workJobOrderService
      .getSpDetails(this.estimateId)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.repairItem = data.map((item: any) => ({
              ...item,
              IsEditable: false,
            }));
            console.log("this.repairItem spdetails:", this.repairItem);
            this.populateRepairItemsFormArray();
          }
        },
        error: () => {},
      });
  }

  get issuanceControls(): FormArray {
    return this.WorkOrderForm.get("issuanceControls") as FormArray;
  }

  getRepairSetItemDetail(): void {
    this.workJobOrderService.getRepairSetItemDetail();
  }

  onForemanChange(event: Event): void {
    const selectedId = this.WorkOrderForm.get("selectedForemanId")?.value;
    this.dataSent.emit(selectedId);
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.StaffIdValue = selectedValue;
  }

  getForeManData(): void {
    this.workJobOrderService.getJobOrderData();
  }

  toggleEdit(item: any, index: number): void {
    item.IsEditable = !item.IsEditable;

    // Update form control enable/disable state
    const repairItemsArray = this.WorkOrderForm.get("repairItems") as FormArray;
    const itemFormGroup = repairItemsArray.at(index) as FormGroup;

    if (!item.IsEditable) {
      itemFormGroup.get("IssuanceQuantity")?.disable();
      itemFormGroup.get("IssuanceRemark")?.disable();
    } else {
      itemFormGroup.get("IssuanceQuantity")?.enable();
      itemFormGroup.get("IssuanceRemark")?.enable();
    }

    if (!item.IsEditable) {
      const repairItemsArray = this.WorkOrderForm.get(
        "repairItems"
      ) as FormArray;
      const itemFormGroup = repairItemsArray.at(index) as FormGroup;
      const consumedIssuanceItem: ConsumedIssuance = {
        mode: item.Mode,
        code: item.Code,
        repairDescription: item.Description,
        partDescription: item.PartDescription,
        partCode: item.PartCode,
        currency: item.Currency,
        mfgCode: item.MfgCode,
        maxQty: item.MaxQty,
        id: item.ID,
        issuanceQuantity:
          itemFormGroup.get("IssuanceQuantity")?.value || item.IssuanceQuantity,
        consumedQuantity: item.ConsumedQuantity,
        unblockQuantity: item.UnblockQuantity,
        isRefrigerant: item.IsRefrigerant,
        issuanceRemark:
          itemFormGroup.get("IssuanceRemark")?.value || item.IssuanceRemark,
        consumedRemark: item.IssuanceRemark,
        estimateId: this.estimateId,
      };
      const existingIndex = this.consumedIssuance.findIndex(
        (ci) => ci.id === item.ID
      );
      if (existingIndex !== -1) {
        this.consumedIssuance[existingIndex] = consumedIssuanceItem;
      } else {
        this.consumedIssuance.push(consumedIssuanceItem);
      }

      this.workJobOrderService
        .updateConsumedIssuance(consumedIssuanceItem)
        .subscribe({
          next: (res) => {
            this.consumedIssuance = [];
            this.sharedService2.setStatusMessage(
              "Item updated successfully",
              "success"
            );
          },
          error: (error) => {
            const errorIndex = this.consumedIssuance.findIndex(
              (ci) => ci.id === item.ID
            );
            if (errorIndex !== -1) {
              this.consumedIssuance.splice(errorIndex, 1);
            }
            this.sharedService2.setStatusMessage(
              "Error updating item",
              "error"
            );
          },
        });
    }
  }

  IsEstimateApproved(): void {
    this.containerService.IsEstimateApproved(this.estimateId);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.consumedIssuance = [];
  }
}
