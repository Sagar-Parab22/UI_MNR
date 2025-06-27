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

  constructor(
    public inject: Injector,
    private router: Router,
    private route: ActivatedRoute,
    public workJobOrderService: WorkJobOrderService,
    private damageReportingService: DamageReportingService,
    public act: WojoOrdersComponent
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
    });
  }

  private getWorkOrderData() {
    //debugger;
    this.workJobOrderService.getWorkOrderData();
    if (this.workJobOrderService.workOrder) {
      this.workOrder = this.workJobOrderService.workOrder;
      this.WorkOrderForm.patchValue({
        ApprovedTime: this.workOrder?.ApprovedTime || "",
        EstimateSendBy: this.workOrder?.EstimateSendBy || "",
        EstimateStatus: this.workOrder?.EstimateStatus || "",
        EstimateCompletedOn: this.workOrder?.EstimateCompletedOn || "",
        EstimateCreatedDate: this.workOrder?.EstimateCreatedDate || "",
        EstimateID: this.workOrder?.EstimateID || null,
        Number: this.workOrder?.Number || "",
        LongName: this.workOrder?.LongName || "",
        Code: this.workOrder?.Code || "",
        DIMValue: this.workOrder?.DIMValue || "",
        OperatorSizeType: this.workOrder?.OperatorSizeType || "",
        EIRNo: this.workOrder?.EIRNo || "",
        InFlowDt: this.workOrder?.InFlowDt || "",
        CSCPlateNo: this.workOrder?.CSCPlateNo || "",
      });
    }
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
    this.workJobOrderService.getSpDetailsData();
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
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
