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
import { Subject } from "rxjs/internal/Subject";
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
  estimateId: number;
  StaffIdValue: any;
  confirmationMessage = "";
  pendingConfirmation = false;
  EstimateID: number;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  confirmationAction: "deleteWorkOrder" | "printAfterUpdate" | null = null;
  confirmationCallback: ((confirmed: boolean) => void) | null = null;
  @Output() submitted = new EventEmitter<void>();
  private sharedService2 = inject(SharedDataService2);
  // @ViewChild(WojoOrdersComponent) wojoOrdersComp!: WojoOrdersComponent;
  consumedIssuance: ConsumedIssuance[] = [];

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
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        this.estimateId = params["id"];
      });

    this.initializeForm();
    this.getWorkOrderData();
    this.getForeManData();
    this.getSpDetails();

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
      EstimateCompletedOn: [""], // Adapted key without space
      EstimateSendBy: [""],
      SentOn: [""],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      TotalCharges: [0],
      ApprovedBy: [""],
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
      Remark: [""],
      IsEditable: [false],
    });

    // Add real-time validation for IssuanceQuantity
    this.WorkOrderForm.get('IssuanceQuantity')?.valueChanges.subscribe((value) => {
      const issuanceQty = Number(value) || 0;
      if (issuanceQty < 0) {
        this.WorkOrderForm.get('IssuanceQuantity')?.setValue(0);
        this.sharedService2.setStatusMessage("Issuance Quantity cannot be negative", "error");
      }
    });
    
  }

  get repairItems(): FormArray {
    return this.WorkOrderForm.get('repairItems') as FormArray;
  }

  private getWorkOrderData() {
    //debugger;
    this.workJobOrderService.getWorkOrderData();
  }

  hasIssuanceQuantity(): boolean {
    return this.repairItem.some(row => {
      const max = row.MaxQty || 0;
      const qty = this.WorkOrderForm.get('IssuanceQuantity')?.value || 0;
      return qty > max;
    });
  }

  showDeleteConfirmation() {
    this.pendingConfirmation = true;
    this.confirmationAction = "deleteWorkOrder";
    this.confirmationMessage =
      "Are you sure you want to delete the Work Order?";
  }

  print() {
    this.pendingConfirmation = true;
    this.confirmationAction = "printAfterUpdate";
    this.confirmationMessage = "Do you want to print the Work Order?";
  }

  confirmAction() {
    //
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

  cancelAction() {
    //
    this.pendingConfirmation = false;

    if (this.confirmationCallback) {
      this.confirmationCallback(false); // false means user declined
      this.confirmationCallback = null;
    }

    this.confirmationAction = null;
  }

  updateWorkOrderData() {
    // Check if any IssuanceQuantity exceeds MaxQty
    if (this.hasIssuanceQuantity()) {
      this.sharedService2.setStatusMessage("Cannot update: Some issuance quantities exceed their maximum values. Please correct the quantities first.", "error");
      return;
    }

    const data = {
      GeoId: 4,
      EstimateID: this.estimateId,
      StaffId: this.StaffIdValue,
      CrtBy: 4,
    };
    if (this.WorkOrderForm.invalid) {
      this.WorkOrderForm.markAllAsTouched();
      return;
    }
    this.workJobOrderService.updatejoborder(data).subscribe({
      next: (res) => {
        this.print();
        this.pendingConfirmation = true;
        // this.submitted.emit();

        this.confirmationCallback = (confirmed: boolean) => {
          if (!confirmed) {
            //debugger
            this.act.completeStep();
          }
        };
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "updateJobOrder"
        );
      },
    });
  }

  printEstimate() {
    this.route.queryParams.subscribe((params) => {
      this.EstimateID = params["id"];
    });
    const estimateId = Number(this.EstimateID);
    const siteId = 4;

    this.damageReportingService.printWorkOrder(estimateId, siteId);
  }

  deleteWorkOrder() {
    this.workJobOrderService.deleteWorkOrderData();
  }

  getSpDetails() {
    debugger
    this.workJobOrderService.getSpDetails(this.estimateId)
    .pipe(takeUntil(this.destroy$))
    .subscribe({
      next: (data) => {
        if (Array.isArray(data) && data.length > 0) {
          this.repairItem = data.map((item: any) => ({
            
            ...item,
            IsEditable: false,
          }));
        }
      },
      error: () => {
      },
    });

  //   const issuanceArray = this.WorkOrderForm.get('issuanceControls') as FormArray;

  // this.repairItem.forEach(item => {
  //   issuanceArray.push(
  //     this.fb.control(item.IssuanceQuantity, [Validators.min(0)])
  //   );
  // });
   // this.workJobOrderService.getSpDetailsData();

  }

  get issuanceControls(): FormArray {
    return this.WorkOrderForm.get('issuanceControls') as FormArray;
  }

  getRepairSetItemDetail() {
    this.workJobOrderService.getRepairSetItemDetail();
  }

  onForemanChange(event: Event) {
    const selectedId = this.WorkOrderForm.get("selectedForemanId")?.value;
    this.dataSent.emit(selectedId);
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.StaffIdValue = selectedValue;
  }

  getForeManData(): void {
    this.workJobOrderService.getJobOrderData();
  }

  validateValue(item: any) {
    if (item.issuanceQty > item.reservedQty) {
      item.issuanceQty = item.reservedQty;
    }
    if (item.issuanceQty < 0) {
      item.issuanceQty = 0;
    }
  }

  toggleEdit(item: any) {
    item.IsEditable = !item.IsEditable;
    if(!item.IsEditable){
      // Map the item to match ConsumedIssuance interface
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
        issuanceQuantity: item.IssuanceQuantity,//this.WorkOrderForm.get('IssuanceQuantity')?.value,//item.IssuanceQuantity,
        consumedQuantity: item.ConsumedQuantity,
        unblockQuantity: item.UnblockQuantity,
        isRefrigerant: item.IsRefrigerant,
        issuanceRemark: item.Remark,
        consumedRemark: item.Remark,
        estimateId: this.estimateId,
      };
      // Add to array if not already present, or update existing item
      const existingIndex = this.consumedIssuance.findIndex(ci => ci.id === item.ID);
      if (existingIndex !== -1) {
        this.consumedIssuance[existingIndex] = consumedIssuanceItem;
      } else {
        this.consumedIssuance.push(consumedIssuanceItem);
      }
      
      this.workJobOrderService.updateConsumedIssuance(consumedIssuanceItem).subscribe({
        next: (res) => {
          console.log(res);
          // Clear the array after successful update
          this.consumedIssuance = [];
        },
        error: (error) => {
          console.error('Error updating consumed issuance:', error);
          // Remove the item from array on error
          const errorIndex = this.consumedIssuance.findIndex(ci => ci.id === item.ID);
          if (errorIndex !== -1) {
            this.consumedIssuance.splice(errorIndex, 1);
          }
        }
      });
    }
  }

  IsEstimateApproved(){
    this.containerService.IsEstimateApproved(this.estimateId);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    // Clear the consumed issuance array
    this.consumedIssuance = [];
  }
}
