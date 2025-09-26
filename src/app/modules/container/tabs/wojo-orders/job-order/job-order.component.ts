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
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { ConsumedIssuance } from "../../closure/models/model.interface";

@Component({
  selector: "app-job-order",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    JobOrderReassignComponent,
    ReactiveFormsModule,
    FormsModule,
    StatusMessageComponent,
  ],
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
  repairItemList: JobOrderDetail[] = [];
  workOrder: Estimate;
  selectedForemanId: string = "";
  remark: string = "";
  private check: boolean = false;
  IsRepairItem: boolean = false;

  JobOrderForm: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  reassignFlag: boolean = false;
  private sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  consumedIssuance: ConsumedIssuance[] = [];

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
      selectedForemanId: ["", [Validators.required]],
      IssuanceQuantity: [
        this.jobOrder?.IssuanceQuantity || 0,
        [Validators.min(0)],
      ],
      IssuanceRemark: [""],
      IsEditable: [false],
    });
  }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params: any) => {
        this.estimateID = params["id"];
      });

    // this.getJobOrderData();
    this.getForeManData();
    this.getWorkOrderData();
    //this.getSpDetails();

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
        this.getJobOrderData();
      });
  }

  showStatusMessage(message: string, type: "success" | "error" = "success") {
    this.statusMessage = message;
    this.statusType = type;

    // Auto-clear after 5 seconds
    setTimeout(() => {
      this.statusMessage = null;
    }, 5000);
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
            this.index < data.length
          ) {
            // '<' not '<='
            this.jobOrderData = data[this.index];

            this.JobOrderForm.patchValue({
              ...this.jobOrderData,
              selectedForemanId: this.jobOrderData.AssignedTo || "",
            });

            // Load SP details only for this JO
            this.getSpDetailsForCurrentJob();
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

  private getSpDetailsForCurrentJob(): void {
    if (!this.estimateID || !this.jobOrderData) {
      this.repairItemList = [];
      return;
    }

    const edid = this.jobOrderData.EstimateDetailId;
    // ModeCode can have trailing spaces like "03/5122    "
    const [modePart, codePart] = (this.jobOrderData.ModeCode || "")
      .split("/")
      .map((s) => (s ?? "").trim());

    this.orderService
      .getSpDetails(this.estimateID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (rows) => {
          const list = (Array.isArray(rows) ? rows : []).map((item) => ({
            ...item,
            IsEditable: false,
          }));

          // Prefer filtering by EstimateDetailId; fall back to Mode+Code if needed
          this.repairItemList = list.filter((x) => {
            const xEdid = x.EstimateDetailID ?? x.EstimateDetailId;
            const xMode = `${x.Mode ?? ""}`.trim();
            const xCode = `${x.Code ?? ""}`.trim();
            return (
              (edid && xEdid === edid) ||
              (modePart && codePart && xMode === modePart && xCode === codePart)
            );
          });
        },
        error: (error) => {
          this.logger?.error(
            "Error fetching SP details",
            error,
            this.constructor.name,
            "getSpDetailsForCurrentJob"
          );
        },
      });
  }

  onForemanChange(): void {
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

    // const data = { //commented on 25/06/2025
    //   siteID: this.siteID,
    //   RepairModeCode: this.workOrder.ModeCodeDescription,
    //   ISOSizeTypeId: this.workOrder.ISOSizeTypeId,
    //   OperatorId: this.workOrder.OperatorId,
    //   EstimateId: this.workOrder.EstimateID,
    // };

    // this.orderService
    //   .getRepairSetItemDetails(data)
    //   .subscribe({
    //     next: (data) => {
    //       this.repairItemList = data.map((item: any) => ({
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
    const selectedForemanId = this.JobOrderForm.get("selectedForemanId")?.value;
    const data = {
      index: this.index,
      EstimateDtlId: this.jobOrderData?.EstimateDetailId,
      JobNo: this.jobOrderData?.JobOrder,
      AssignedTo: selectedForemanId,
      IssuanceRemark: this.remark,
    };
    this.sharedData.setData(data);
  }

  getSpDetails(): void {
    this.orderService
      .getSpDetails(this.estimateID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.repairItemList = data
              // .filter(item => item.EstimateDetailID === this.jobOrder.EstimateDetailId)
              .map((item) => ({
                ...item,
                // IsRepairItem: this.repairItemList.length > 0 ? true : false,
                IsEditable: false,
              }));
          }
        },
        error: (error) => {},
      });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onCheckboxChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const isChecked = input.checked;

    const selectedForemanId = this.JobOrderForm.get("selectedForemanId")?.value;

    if (isChecked && !selectedForemanId) {
      input.checked = false;
      this.check = false;
      this.showStatusMessage(
        "Please select a foreman before proceeding.",
        "error"
      );
      return;
    }

    this.check = isChecked;

    if (isChecked && selectedForemanId) {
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

  toggleEdit(item: any): void {
    item.IsEditable = !item.IsEditable;
    if (!item.IsEditable) {
      this.validateValue(item);
      if (!item.IsEditable) {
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
          issuanceQuantity: item.IssuanceQuantity, //this.WorkOrderForm.get('IssuanceQuantity')?.value,//item.IssuanceQuantity,
          consumedQuantity: item.ConsumedQuantity,
          unblockQuantity: item.UnblockQuantity,
          isRefrigerant: item.IsRefrigerant,
          issuanceRemark: item.IssuanceRemark,
          consumedRemark: item.IssuanceRemark,
          estimateId: this.estimateID,
        };
        // Add to array if not already present, or update existing item

        const existingIndex = this.consumedIssuance.findIndex(
          (ci: ConsumedIssuance) => ci.id === item.ID
        );
        if (existingIndex !== -1) {
          this.consumedIssuance[existingIndex] = consumedIssuanceItem;
        } else {
          this.consumedIssuance.push(consumedIssuanceItem);
        }

        this.orderService
          .updateConsumedIssuance(consumedIssuanceItem)
          .subscribe({
            next: (res) => {
              console.log(res);
              // Clear the array after successful update
              this.consumedIssuance = [];
            },
            error: (error) => {
              console.error("Error updating consumed issuance:", error);
              // Remove the item from array on error
              const errorIndex = this.consumedIssuance.findIndex(
                (ci: ConsumedIssuance) => ci.id === item.ID
              );
              if (errorIndex !== -1) {
                this.consumedIssuance.splice(errorIndex, 1);
              }
            },
          });
      }
    }
  }

  onQuantityChange(item: JobOrderDetail, event: Event): void {
    // Guard clause if item is not valid
    if (!item) return;

    // Get the input element and its current value
    const inputElement = event.target as HTMLInputElement;
    let currentValue = Number(inputElement.value);

    // Define max and min values for clarity
    const reservedQty = Number(item.MaxQty) || 0;
    const minQty = 0;

    // Validate the value
    if (currentValue > reservedQty) {
      currentValue = reservedQty; // Cap the value at the max
    } else if (currentValue < minQty) {
      currentValue = minQty; // Ensure the value is not negative
    }

    // Update both the model and the input's display value
    // This is the key to preventing the invalid number (e.g., 49) from appearing
    item.IssuanceQuantity = currentValue;
    inputElement.value = currentValue.toString();
  }

  onRemarkChange(item: JobOrderDetail, event: Event): void {
    if (!item) return;
    const textarea = event;
    item.Remark = textarea;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.consumedIssuance = [];
  }

  onReAssignCheckboxChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.reassignFlag = isChecked;
  }
}
