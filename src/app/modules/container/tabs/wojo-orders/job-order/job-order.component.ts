import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Injector,
  Input,
  Output,
} from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { takeUntil } from "rxjs/internal/operators/takeUntil";
import { Subject } from "rxjs/internal/Subject";
import { WorkJobOrderService } from "../../../services/wojo.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { EstimateJob, ForemanData } from "../models/model.interface";
import { JobOrderService } from "../services/shared_data.service";

@Component({
  selector: "app-job-order",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule, FormsModule],
  templateUrl: "./job-order.component.html",
  styleUrl: "./job-order.component.css",
})
export class JobOrderComponent extends LoggerHolderMixin(
  class {
    constructor(public injector: Injector) {}
  }
) {
  showForm: boolean = true;
  jobOrderData: EstimateJob;
  estimateID: number = 59;
  siteID: number = 4;
  foremanData: ForemanData[] = [];

  @Input() jobOrder: any;
  @Input() checkboxChange: any;
  @Input() index!: number;

  @Output() onDelete = new EventEmitter<number>();
  @Output() onSelected = new EventEmitter<any>();
  @Output() SetJobOrderId = new EventEmitter<any>();
  selectedForemanId: string = "";
  remark: string = "";

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  JobOrderForm!: FormGroup;
  private fb = inject(FormBuilder);
  private destroy$ = new Subject<void>();
  @Input() data: any;

  constructor(
    public inject: Injector,
    private orderService: WorkJobOrderService,
    private sharedData: JobOrderService
  ) {
    super(inject);
    this.JobOrderForm = this.fb.group({
      AssignedTo: [""],
      CurrencyName: [""],
      Description: [""],
      EstimateDetailId: [""],
      JobOrder: [""],
      LabourHours: [0],
      LabourValue: [0],
      MaterialValue: [0],
      ModeCode: [""],
      Qty: [0],
      TotalValue: [0],
    });
  }

  ngOnInit(): void {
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
            this.SetJobOrderId.emit(this.jobOrderData.JobOrder);
            this.jobOrderData &&
              this.JobOrderForm.patchValue(this.jobOrderData);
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

    this.getForeManData();
  }

  onForemanChange(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedForemanId = selectElement.value;
  }

  onTextareaInput(event: Event) {
    this.remark = (event.target as HTMLTextAreaElement).value;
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

  updateDataFromParent(isChecked: boolean) {
    if (isChecked) {
      this.sharedData.addIndex(this.index);
      this.setData();
    } else {
      this.sharedData.removeIndex(this.index);
      this.sharedData.removeDataByIndex(this.index);
    }
  }

  setData() {
    const data = {
      index: this.index,
      EstimateDtlId: this.jobOrderData?.EstimateDetailId,
      JobOrder: this.jobOrderData?.JobOrder,
      AssignedTo: Number(this.selectedForemanId),
      Remark: this.remark,
    };
    this.sharedData.setData(data);
  }

  onCheckboxChange(event: any) {
    const isChecked = (event.target as HTMLInputElement).checked;
    if (isChecked) this.setData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
