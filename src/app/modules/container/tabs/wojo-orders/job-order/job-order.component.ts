import { CommonModule } from "@angular/common";
import {
  Component,
  inject,
  Injector,
  Input,
  OnInit,
  OnDestroy,
} from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Subject, takeUntil } from "rxjs";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import {
  Estimate,
  EstimateJob,
  ForemanData,
  JobOrderDetail,
} from "../models/model.interface";
import { JobOrderService } from "../services/shared_data.service";
import { ActivatedRoute } from "@angular/router";
import { JobOrderReassignComponent } from "./job-order-reassign/job-order-reassign.component";

@Component({
  selector: "app-job-order",
  standalone: true,
  imports: [CommonModule, NzIconModule, JobOrderReassignComponent, ReactiveFormsModule, FormsModule],
  templateUrl: "./job-order.component.html",
  styleUrl: "./job-order.component.css",
})
export class JobOrderComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  @Input() jobOrder: any;
  @Input() index!: number;
  @Input() data: any;

  showForm: boolean = true;
  jobOrderData: EstimateJob = {
    AssignedTo: null,
    CurrencyName: "",
    Description: "",
    EstimateDetailId: 0,
    JobOrder: "",
    LabourHours: 0,
    LabourValue: 0,
    MaterialValue: 0,
    ModeCode: "",
    Qty: 0,
    TotalValue: 0,
  };
  estimateID: number = 0;
  siteID: number = 4;
  foremanData: ForemanData[] = [];
  repairItem: JobOrderDetail[] = [];
  workOrder: Estimate;
  selectedForemanId: string = "";
  remark: string = "";
  private check: boolean = false;
  IsRepairItem: boolean = false;

  JobOrderForm: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  reassignFlag: boolean = false;


  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private sharedData: JobOrderService,
    private route: ActivatedRoute
  ) {
    super(inject);
    this.initializeForm();
  }

  private initializeForm(): void {
    this.JobOrderForm = this.fb.group({
      AssignedTo: ["", Validators.required],
      CurrencyName: [""],
      Description: [""],
      EstimateDetailId: [""],
      JobOrder: [""],
      LabourHours: [0, [Validators.required, Validators.min(0)]],
      LabourValue: [0, [Validators.required, Validators.min(0)]],
      MaterialValue: [0, [Validators.required, Validators.min(0)]],
      ModeCode: [""],
      Qty: [0, [Validators.required, Validators.min(0)]],
      TotalValue: [0, [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        this.estimateID = params['id'];
      });
      
    this.getJobOrderData();
    this.getForeManData();
    this.getWorkOrderData();
    this.getSpDetails();

  }

  private getWorkOrderData(): void {
    this.orderService
      .getPendingWorkOrderDetails(this.estimateID, this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.workOrder = data[0];
            this.getRepairSetItemDetail();
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error fetching work order data",
            error,
            this.constructor.name,
            "getWorkOrderData"
          );
        },
      });
  }

  private getJobOrderData(): void {
    this.orderService
      .getJobOrder(this.estimateID, this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (
            Array.isArray(data) &&
            data.length > 0 &&
            this.index <= data.length
          ) {
            this.jobOrderData = data[this.index];
            if (this.jobOrderData) {
              this.JobOrderForm.patchValue(this.jobOrderData);
            }
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error fetching job order data",
            error,
            this.constructor.name,
            "getJobOrderData"
          );
        },
      });
  }

  onForemanChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedForemanId = selectElement.value;
    if (this.check) {
      this.setData();
    }
  }

  onTextareaInput(event: Event): void {
    this.remark = (event.target as HTMLTextAreaElement).value;
    if (this.check) {
      this.setData();
    }
  }

  private getForeManData(): void {
    this.orderService
      .getStaffDetails(this.siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.foremanData = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error fetching foreman data",
            error,
            this.constructor.name,
            "getForeManData"
          );
        },
      });
  }

  private getRepairSetItemDetail(): void {
    if (!this.workOrder) return;

    const data = {
      siteID: this.siteID,
      RepairModeCode: this.workOrder.ModeCodeDescription,
      ISOSizeTypeId: this.workOrder.ISOSizeTypeId,
      OperatorId: this.workOrder.OperatorId,
      EstimateId: this.workOrder.EstimateID,
    };

    // this.orderService
    //   .getRepairSetItemDetails(data)
    //   .subscribe({
    //     next: (data) => {
    //       this.repairItem = data.map((item: any) => ({
    //         ...item,
    //         IsEditable: false,
    //         IssuanceQty: 0,
    //         Remark: '',
    //         Mode: item.Mode || '',
    //         Code: item.Code || '',
    //         PartCode: item.PartCode || '',
    //         Description: item.Description || '',
    //         IsRefrigerant: item.IsRefrigerant || false,
    //         MaxQty: item.MaxQty || 0,
    //         ConsumedQuantity: item.ConsumedQuantity || 0
    //       }));
    //     },
    //     error: (error) => {
    //       this.logger?.error(
    //         "Error fetching repair set item details",
    //         error,
    //         this.constructor.name,
    //         "getRepairSetItemDetail"
    //       );
    //     },
    //   });
  }

  private setData(): void {
     ;
    const data = {
      index: this.index,
      EstimateDtlId: this.jobOrderData?.EstimateDetailId,
      JobNo: this.jobOrderData?.JobOrder,
      AssignedTo: this.selectedForemanId,
      Remark: this.remark,
    };
    this.sharedData.setData(data);
  }

  private getSpDetails(): void {
    this.orderService
      .getSpDetails(this.estimateID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.repairItem = data.map(item => ({
              ...item,
              IsRepairItem: this.repairItem.length > 0 ? true : false,
              IsEditable: false
            }));
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error fetching SP details",
            error,
            this.constructor.name,
            "getSpDetails"
          );
        },
      });
  }

  onCheckboxChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.check = isChecked;
    if (isChecked) {
      this.setData();
    } else {
      this.sharedData.removeDataByIndex(this.index);
    }
  }

  validateValue(item: JobOrderDetail): void {
    if (!item) return;
    // Ensure IssuanceQuantity is a number
    const issuanceQty = Number(item.IssuanceQuantity) || 0;
    const reservedQty = Number(item.MaxQty) || 0;

    if (issuanceQty > reservedQty) {
      item.IssuanceQuantity = reservedQty;
    }
    if (issuanceQty < 0) {
      item.IssuanceQuantity = 0;
    }
  }

  toggleEdit(item: JobOrderDetail): void {
    if (!item) return;
    item.IsEditable = !item.IsEditable;
    if (!item.IsEditable) {
      this.validateValue(item);
    }
  }

  onQuantityChange(item: JobOrderDetail): void {
    if (!item) return;
    this.validateValue(item);
  }

  onRemarkChange(item: JobOrderDetail, event: Event): void {
    if (!item) return;
    const textarea = event;
    item.Remark = textarea;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onReAssignCheckboxChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.reassignFlag = isChecked;
  }
  
}
