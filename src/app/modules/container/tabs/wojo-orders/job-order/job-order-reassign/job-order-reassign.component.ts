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

@Component({
  selector: "app-job-order-reassign",
  standalone: true,
  imports: [FormsModule, CommonModule, NzIconModule],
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

  private destroy$ = new Subject<void>();
  ForemanData: ForemanData[] = [];
  selectedForemanId: string = "";
  damageData: any[] = [];
  jobOrderData: any[] = [];
  EstimateID: number = 0;

  // normalized work values
  jobOrderNo: string | null = null;
  remarks: string = "";

  constructor(
    public inject: Injector,
    private reassignService: ReassignService,
    private workjoborderService: WorkJobOrderService,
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

    // initial normalize of JobOrder if passed before ngOnChanges fires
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

  // helper to check if we can reassign (used to disable button)
  canReassign(): boolean {
    return !!this.selectedForemanId && !!this.jobOrderNo;
  }

  ReasssignJobOrder() {
    const data = {
      EstimateId: this.EstimateID,
      JONo: this.jobOrderNo,
      EstimateDtlID: this.selectedForemanId,
      StaffId: this.selectedForemanId,
      Remarks: this.remarks || null,
    };

    this.workjoborderService
      .reAssignJobOrder(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (_resp: any) => {
          // optional: inform user / close panel
          this.hideReassignPanel();
        },
        error: (error: Error) => {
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
