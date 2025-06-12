import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Injector,
  OnDestroy,
  OnInit,
  Output,
  ViewChild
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

@Component({
  selector: "app-work-order",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule, FormsModule,StatusMessageComponent],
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
  private activatedRoute = inject(ActivatedRoute);
  workOrder: Estimate;
  foremanData: any[] = [];
  siteID: number = 4;
  EstimationID: number = 0;
  yourValue = 0;
  maxValue = 10;
  repairItem: JobOrderDetail[] = [];
  @Output() dataSent = new EventEmitter<string>();
  selectedForemanId: string = "";
  WorkOrderDataView = FormGroup;
  estimateId: number;
  StaffIdValue: any;
  confirmationMessage = '';
  pendingConfirmation = false;
  EstimateID: number;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' = 'success';
  confirmationAction: 'deleteWorkOrder' | 'printAfterUpdate' | null = null;
  confirmationCallback: ((confirmed: boolean) => void) | null = null;
  @Output() submitted = new EventEmitter<void>();
  private sharedService2 = inject(SharedDataService2);
  // @ViewChild(WojoOrdersComponent) wojoOrdersComp!: WojoOrdersComponent;

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private workjoborderService: WorkJobOrderService,
    private router:Router,
    private damageReportingService: DamageReportingService,
    private route: ActivatedRoute,
    public act:WojoOrdersComponent
    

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
    // this.getWorkOrderData();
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
      CrtByTokenID: [null],
      EstimateCreatedDate: [""],
      EDILogCreatedDate: [""],
      Name: [""],
      OperatorId: [null],
      ISOSizeTypeId: [null],
      ModeCodeDescription: [""],
      selectedForemanId:["",[Validators.required]]
    });
  }

  private getWorkOrderData() {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimationID = containerId;
    });

    const estimateID: number = this.EstimationID;
    const siteID: number = 4;
    this.orderService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.WorkOrderForm.patchValue({
              ApprovedTime: this.workOrder.ApprovedTime,
              EstimateSendBy: this.workOrder.EstimateSendBy,
              EstimateStatus: this.workOrder.EstimateStatus,
              EstimateCompletedOn: this.workOrder.EstimateCompletedOn,
              EstimateID: this.workOrder.EstimateID,
              selectedForemanId: (this.workOrder as any).AssignedTo || ""
            });
            this.getRepairSetItemDetail();
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "ngOnInit"
          );
        },
      });
  }

  showDeleteConfirmation() {
    this.pendingConfirmation = true;
   this.confirmationAction = 'deleteWorkOrder';
    this.confirmationMessage = "Are you sure you want to delete the Work Order?"
  }

  print() {
    this.pendingConfirmation = true;
   this.confirmationAction = 'printAfterUpdate';
    this.confirmationMessage = "Do you want to print the Work Order?"
  }
  
  confirmAction() {
    debugger
    this.pendingConfirmation = false;
  
   if (this.confirmationAction === 'deleteWorkOrder') {
      this.deleteWorkOrder();
    }else if (this.confirmationAction === 'printAfterUpdate') {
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
    debugger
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
    if(this.WorkOrderForm.invalid){
      this.WorkOrderForm.markAllAsTouched();
      return;
    }
    this.workjoborderService.updatejoborder(data).subscribe({
      next: (res) => {
        this.print();
        this.pendingConfirmation = true;
        // this.submitted.emit();

        this.confirmationCallback=(confirmed :boolean)=>{
          if(!confirmed){
            debugger
            this.act.completeStep();       }
        }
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
    const EstiamteID = this.estimateId;
    const SiteID = 4;
    this.workjoborderService.deleteWorkOrder(EstiamteID, SiteID).subscribe({
      next: (response) => {
        const message =
          response.description || "Work Order Deleted Successfully.";
        const type = response.type === "ERROR" ? "error" : "error";
        this.sharedService2.setStatusMessage(message, type);
        this.router.navigate(["/container"]);
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
        this.router.navigate(["/container"]);
      },
    });
  }

  getSpDetails() {
    const EstiamteID: number = this.EstimationID;

    this.orderService
      .getSpDetails(EstiamteID)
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
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "ngOnInit"
          );
        },
      });
  }

  getRepairSetItemDetail() {
    const data = {
      siteID: this.siteID,
      RepairModeCode: this.workOrder?.ModeCodeDescription,
      ISOSizeTypeId: this.workOrder?.ISOSizeTypeId,
      OperatorId: this.workOrder?.OperatorId,
      EstimateId: this.WorkOrderForm.get("EstimateID")?.value,
    };
    this.orderService
      .getRepairSetItemDetails(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          // this = data
          //   .filter((item: any) => item.PartCode !== null)
          //   .map((item: any) => ({
          //     ...item,
          //     IsEditable: false,
          //   }));
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getRepairSetItemDetail"
          );
        },
      });
  }

  onForemanChange(event: Event) {
    const selectedId = this.WorkOrderForm.get('selectedForemanId')?.value;
    this.dataSent.emit(selectedId);
    const selectedValue = +(event.target as HTMLSelectElement).value;
    this.StaffIdValue = selectedValue;
  }

  getForeManData(): void {
    this.orderService
      .getStaffDetails(this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.foremanData = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getForeManData"
          );
        },
      });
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
