import { CommonModule } from "@angular/common";
import {
  Component,
  Injector,
  Input,
  OnDestroy,
  OnInit,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
  inject,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { WorkJobOrderService } from "../../../../services/wojo.service";
import { ForemanData } from "../../models/model.interface";
import { ReassignService } from "../../../../services/reassign.service";
import { ActivatedRoute } from "@angular/router";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { ClosureSharedService } from "../../../closure/services/sharedService.service";
import { ClouserService } from "../../../../services/clouser.service";

@Component({
  selector: "app-job-order-reassign",
  standalone: true,
  imports: [FormsModule, CommonModule, NzIconModule, StatusMessageComponent],
  templateUrl: "./job-order-reassign.component.html",
  styleUrl: "./job-order-reassign.component.css",
})
export class JobOrderReassignComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit, OnChanges
{
  @Input() showReassignPanel: boolean = false;
  @Input() JobOrder: any;
  @Output() close = new EventEmitter<void>();
  @Output() reassignSuccess = new EventEmitter<number>();

  private destroy$ = new Subject<void>();
  ForemanData: ForemanData[] = [];
  selectedForemanId: string = "";
  damageData: any[] = [];
  jobOrderData: any[] = [];
  EstimateID: number = 0;

  // normalized work values
  jobOrderNo: string | null = null;
  remarks: string = "";
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  jobOrderId: number;
  constructor(
    public inject: Injector,
    private reassignService: ReassignService,
    private workjoborderService: WorkJobOrderService,
    private closuerService: ClouserService,
    private route: ActivatedRoute
  ) {
    super(inject);
    // NOTE: move network calls out of constructor if preferred, but kept as-is
    this.getForeManData();
  }

  ngOnInit(): void {
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe((params) => {
        if (params && params["id"]) {
          this.EstimateID = +params["id"];
        }
      });

    this.getForeManData();
    this.getDamageType();
    this.getJobOrderList(this.EstimateID, 4);

    this.normalizeJobOrderInput();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["JobOrder"]) {
      this.normalizeJobOrderInput();
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // normalize JobOrder input into jobOrderNo and EstimateID if possible
  private normalizeJobOrderInput(): void {
    this.jobOrderNo = null;

    if (!this.JobOrder) {
      return;
    }

    // If JobOrder is an array of items (e.g., multi-select from parent)
    if (Array.isArray(this.JobOrder)) {
      const selectedJobOrders = this.JobOrder.filter(
        (item: any) => item?.selected
      ).map((item: any) => item?.JobOrder || item);
      if (selectedJobOrders.length) {
        const first = selectedJobOrders[0];
        // first could be an object or primitive
        if (typeof first === "object") {
          this.jobOrderNo = first?.JobOrder ?? first?.JONo ?? null;
          this.EstimateID = first?.EstimateID ?? this.EstimateID;
        } else {
          this.jobOrderNo = first;
        }
      }
      return;
    }

    // If JobOrder is a single object
    if (typeof this.JobOrder === "object") {
      this.jobOrderNo = this.JobOrder?.JobOrder ?? this.JobOrder?.JONo ?? null;
      this.EstimateID =
        this.JobOrder?.EstimateID ??
        this.JobOrder?.EstimateId ??
        this.EstimateID;
      return;
    }

    // If JobOrder is primitive (string or number)
    this.jobOrderNo = String(this.JobOrder);
  }

  hideReassignPanel() {
    // tell parent to hide
    this.close.emit();
    // also update local flag in case parent binds two-way or not
    this.showReassignPanel = false;
  }

  reassignJobOrders() {
    this.ReasssignJobOrder();
  }

  getForeManData(): void {
    const siteID = 4;
    this.reassignService
      .getStaffDetails(siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: ForemanData[]) => {
          this.ForemanData = data || [];
        },
        error: (error: Error) => {
          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "getForeManData"
          );
        },
      });
  }

  getDamageType(): void {
    this.reassignService
      .getDamageData()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          this.damageData = data || [];
        },
        error: (error: Error) => {
          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "getDamageType"
          );
        },
      });
  }

  onForemanChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedForemanId = selectElement.value;
  }

  canReassign(): boolean {
    return !!this.selectedForemanId && !!this.jobOrderNo;
  }

  getJobOrderList(estimateID: number, siteID: number) {
    this.closuerService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe((res: any) => {
        if (res && res.length > 0) {
          this.jobOrderId = res[0].ID;
        }
      });
  }

  ReasssignJobOrder() {
    const data = {
      EstimateId: Number(this.EstimateID),
      JONo: this.jobOrderNo,
      EstimateDtlID: Number(this.jobOrderId),
      StaffId: Number(this.selectedForemanId),
      Remarks: this.remarks || null,
    };

    this.workjoborderService
      .reAssignJobOrder(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          const msg =
            Array.isArray(response.messages) && response.messages.length > 0
              ? response.messages[0]
              : response.messages || response;

          const message =
            msg.description || "Job Order Reassigned Successfully.";
          const type =
            msg.type?.toUpperCase() === "SUCCESS" ? "success" : "error";

          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;

          // Only hide panel if success
          if (type === "success") {
            this.reassignSuccess.emit(Number(this.selectedForemanId));
            this.hideReassignPanel();
          }
        },
        error: (error: any) => {
          const errMsg =
            error?.error?.description ||
            "Something went wrong while reassigning.";
          this.sharedService2.setStatusMessage(errMsg, "error");

          this.logger?.error(
            "error",
            error,
            this.constructor.name,
            "ReasssignJobOrder"
          );
        },
      });
  }
}
