import { CommonModule } from "@angular/common";
import { Component, inject, Injector, OnDestroy, OnInit } from "@angular/core";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { Subject } from "rxjs/internal/Subject";
import { takeUntil } from "rxjs";
import { EstimateDetailDTO } from "../models/model.interface";
import { NzIconModule } from "ng-zorro-antd/icon";
import { IndexDbServiceService } from "../../damage-estimation/damage-reporting/service/index-db-service.service";

@Component({
  selector: "app-work-order",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule, FormsModule],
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
  workOrder: EstimateDetailDTO;
  foremanData: any[] = [];
  siteID: number = 4;
  yourValue = 0;
  maxValue = 10;

  tableData = [
    {
      mode: "Manual",
      modeCodeDesc: "Manual - Description A",
      partCode: "PC001",
      partDesc: "Part One Description",
      refrigerant: true,
      reservedQty: 10,
      issuanceRemark: "Urgent",
      issuanceQty: 8,
      consumedQty: 7,
      remark: "Check quality",
      isEditable: false,
    },
    {
      mode: "Auto",
      modeCodeDesc: "Auto - Description B",
      partCode: "PC002",
      partDesc: "Part Two Description",
      refrigerant: false,
      reservedQty: 5,
      issuanceRemark: "Normal",
      issuanceQty: 5,
      consumedQty: 5,
      remark: "",
      isEditable: false,
    },
    {
      mode: "Semi-Auto",
      modeCodeDesc: "Semi-Auto - Description C",
      partCode: "PC003",
      partDesc: "Part Three Description",
      refrigerant: true,
      reservedQty: 15,
      issuanceRemark: "High priority",
      issuanceQty: 14,
      consumedQty: 13,
      remark: "Handle with care",
      isEditable: false,
    },
  ];

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private IDB: IndexDbServiceService
  ) {
    super(inject);
    this.WorkOrderForm = this.fb.group({
      ACEPNo: ["-"],
      ApprovedBy: ["-"],
      ApprovedTime: ["-"],
      CSCPlateNo: ["-"],
      Code: ["-"],
      ContMfgYear: ["-"],
      ContPayload: [0],
      ContTareWeight: [0],
      ContainerNo: ["-"],
      CrtByTokenID: [null],
      DIMValue: ["-"],
      EDILogCreatedDate: [null],
      EIRNo: ["-"],
      EstimateCompletedOn: ["-"],
      EstimateCreatedDate: ["-"],
      EstimateID: [0],
      EstimateSendBy: ["-"],
      EstimateStatus: ["-"],
      ISOSzType: ["-"],
      InFlowDt: ["-"],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      LongName: [null],
      Number: ["-"],
      OPR: ["-"],
      OperatorSizeType: ["-"],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      RepairStaffName: ["-"],
      SentOn: ["-"],
      TotalCharges: [0],
    });
  }

  ngOnInit(): void {
    this.getWorkOrderData();
    this.getForeManData();
    this.getRepairSetItemDetai();
  }

  private getWorkOrderData() {
    const estimateID: number = 59;
    const siteID: number = 4;
    this.orderService
      .getPendingWorkOrderDetails(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.workOrder && this.WorkOrderForm.patchValue(this.workOrder);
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

  async getRepairSetItemDetai() {
    var data = await this.IDB.getData("T_Container", "MNRKey");
    console.log(data);
    debugger;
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
    item.isEditable = !item.isEditable;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
