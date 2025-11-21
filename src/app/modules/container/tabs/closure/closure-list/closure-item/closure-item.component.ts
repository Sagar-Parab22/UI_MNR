import {
  Component,
  Injector,
  Input,
  OnDestroy,
  OnInit,
  inject,
  ViewChild,
  ElementRef,
} from "@angular/core";
import { Subject, takeUntil } from "rxjs";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from "@angular/forms";
import { ClouserService } from "../../../../services/clouser.service";
import {
  EstimateDetails,
  JobOrder,
  JobOrderTimeEntry,
  TimeSheetDTO,
} from "../../models/model.interface";
import { CommonModule } from "@angular/common";
import { ClosureSharedService } from "../../services/sharedService.service";
import { ActivatedRoute, Router } from "@angular/router";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";
import { formatToDateTimeLocal } from "../../../../../../shared/utils/convertToDate";
import { ContainerService } from "../../../../services/container.service";
import { RepairItemsTableComponent } from "../../../wojo-orders/job-order/repair-items-table/repair-items-table.component";
import { JobOrderDetail } from "../../../wojo-orders/models/model.interface";
import { WorkJobOrderService } from "../../../../services/wojo.service";
import { JobOrderReassignComponent } from "../../../wojo-orders/job-order/job-order-reassign/job-order-reassign.component";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-closure-item",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    RepairItemsTableComponent,
    JobOrderReassignComponent,
    StatusMessageComponent,
  ],
  templateUrl: "./closure-item.component.html",
  styleUrl: "./closure-item.component.css",
})
export class ClosureItemComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  repairItemList: JobOrderDetail[] = [];
  JobOrder: any;
  @Input() index!: number;
  @Input() pendingJobOrder: any;
  private destroy$ = new Subject<void>();
  private activatedRoute = inject(ActivatedRoute);
  private route = inject(Router);
  jobOrderData: EstimateDetails;
  pendingJobOrderCompletionList: JobOrder = {
    AssignedOn: "",
    AssignedTo: "",
    Code: "",
    ID: 0,
    JONumber: "",
    JOStatus: "",
    LabourCharges: 0,
    LabourHours: 0,
    MaterialCharges: 0,
    ModeCode: "",
    Qty: 0,
    Responsible: "",
    StaffId: 0,
    TotalCharges: 0,
    JobOrder: "",
  };
  reassignJobOrderList: any;
  reassignFlag: boolean = false;
  timeSheet: JobOrderTimeEntry[] = [];
  ClosureForm!: FormGroup;
  check: boolean;
  dateValue: string = ""; // Must be in 'YYYY-MM-DDTHH:mm' format
  endValue: any;
  minDateTime!: string;
  maxDateTime!: string;
  Flag: string = "Auto";
  EstimateDetailID: number;
  EstimateID: number;
  pendingDeleteRow: any = null;
  @ViewChild("deleteMessage") deleteMessageRef!: ElementRef;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  timesheetCount: number;
  isCompleting: boolean;
  previousStartTime: string | null = null;
  previousEndTime: string | null = null;
  startTimeInterval: any;
  userName: string = "";
  userCrtBy: string;
  staffList: any[] = [];
  userSetTime: boolean = false;
  private timeRefreshInterval: any;
  constructor(
    public inject: Injector,
    private fb: FormBuilder,
    private clouserService: ClouserService,
    private closureSharedService: ClosureSharedService,
    public sharedService2: SharedDataService2,
    public containerService: ContainerService,
    private orderService: WorkJobOrderService,
    private router: Router
  ) {
    super(inject);
  }

  ngOnInit(): void {
    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userCrtBy = userDetails.ID;
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimateID = containerId;
    });

    this.ClosureForm = this.fb.group(
      {
        startTime: [""],
        endTime: [""],
        timeSpent: [""],
        JoNumber: [""],
        AssignedTo: [""],
        AssignedToID: [null],
        JobOrder: [""],
      },
      {
        validators: [this.dateTimeRangeValidator("startTime", "endTime")],
      }
    );

    // --- ensure current local date/time defaults are set if inputs are empty ---
    const nowLocal = this.getCurrentDateTimeLocal();
    // set min/max initially to now (they may be adjusted later by data)
    this.minDateTime = nowLocal;
    this.maxDateTime = nowLocal;

    // Only set defaults when the form controls have no value (so later flows can override)
    const startControl = this.ClosureForm.get("startTime");
    const endControl = this.ClosureForm.get("endTime");

    if (!startControl?.value) {
      startControl?.setValue(nowLocal, { emitEvent: false });
      this.previousStartTime = nowLocal;
    } else {
      this.previousStartTime = startControl.value;
    }

    if (!endControl?.value) {
      endControl?.setValue(nowLocal, { emitEvent: false });
      this.previousEndTime = nowLocal;
    } else {
      this.previousEndTime = endControl.value;
    }
    // -------------------------------------------------------------------------

    this.ClosureForm.get("startTime")?.valueChanges.subscribe(() =>
      this.calculateDuration()
    );
    this.ClosureForm.get("endTime")?.valueChanges.subscribe(() =>
      this.calculateDuration()
    );
    this.fillAllJobOrders();
    const user = localStorage.getItem("UserDetails");
    if (user) {
      const userData = JSON.parse(user);
      this.userName = userData.DisplayName;
    }

    this.sharedService2.statusMessage$
      .pipe(takeUntil(this.destroy$))
      .subscribe((message) => {
        this.statusMessage = message;

        if (message) {
          setTimeout(() => {
            this.statusMessage = null;
            this.sharedService2.setStatusMessage(null);
          }, 3000);
        }
      });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });

    this.getSpDetails();
    // this.getPendingJobOrderCompletionList(this.EstimateID, 4);

    this.getStaffDetails();

    this.timeRefreshInterval = setInterval(() => {
      const now = this.getCurrentDateTimeLocal();
      this.maxDateTime = now;
      const endControl = this.ClosureForm.get("endTime");

      if (endControl) {
        const currentValue = endControl.value;
        if (!currentValue || !this.userSetTime) {
          endControl.setValue(now, { emitEvent: true });
          this.previousEndTime = now;
        }

        this.validateEndTime();
      }
    }, 1000);
  }

  // --- NEW METHOD IN ClosureItemComponent ---
  onEndTimeChange(event: Event): void {
    // Check if the value is different from the last system-set time (optional check)
    const endControl = this.ClosureForm.get("endTime");

    if (endControl?.value) {
      this.userSetTime = true;
    }

    // validation logic will run via valueChanges subscription,
    // but this flag ensures the interval stops overwriting it.
  }

  fillAllJobOrders(): void {
    const estimateID = this.EstimateID;
    const siteID = 4;
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.jobOrderData = data[this.index];
            // this.getPendingJobOrderCompletionList(this.EstimateID, 4);
            // this.EstimateID = this.EstimateID;
            this.EstimateDetailID = this.jobOrderData.ID;
            this.previousEndTime = this.ClosureForm.get("endTime")?.value;

            // console.log("this.jobOrderData.CrtDate",this.convertToDateTimeLocal(
            //   this.jobOrderData.CrtDate || ""
            // ));
            // console.log("endTime",this.getCurrentDateTimeLocal());

            this.minDateTime = this.convertToDateTimeLocal(
              this.jobOrderData.CrtDate || ""
            );

            this.maxDateTime = this.getCurrentDateTimeLocal();
            this.previousStartTime = this.ClosureForm.get("startTime")?.value;
            this.previousEndTime = this.ClosureForm.get("endTime")?.value;
            this.isCompleting = true;

            this.pendingJobOrderCompletionList = data[this.index];

            this.ClosureForm.get("JoNumber")?.setValue(
              this.pendingJobOrderCompletionList.JONumber
            );
            this.ClosureForm.get("AssignedTo")?.setValue(
              this.pendingJobOrderCompletionList.AssignedTo
            );

            this.ClosureForm.get("startTime")?.setValue(
              formatToDateTimeLocal(
                this.pendingJobOrderCompletionList?.AssignedOn
              )
            );

            // console.log("closure form",formatToDateTimeLocal(this.pendingJobOrderCompletionList?.AssignedOn))

            this.getReassignJobOrderList(
              4,
              this.jobOrderData.StaffId,
              this.jobOrderData.ID,
              this.jobOrderData.JONumber
            );
            this.getTimeSheet(
              this.jobOrderData.StaffId,
              this.jobOrderData.JONumber,
              this.EstimateDetailID
            );
          }
          this.computeMinStartDateTime();
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "fillAllJobOrders"
          );
        },
      });
  }

  private computeMinStartDateTime(): void {
    const anchors: (string | undefined)[] = [
      this.pendingJobOrderCompletionList?.AssignedOn,
      this.timeSheet?.length
        ? this.timeSheet[this.timeSheet.length - 1]?.ToTime
        : undefined,
      this.jobOrderData?.CrtDate,
    ];

    const validDates = anchors
      .filter(Boolean)
      .map((v) => new Date(v as string))
      .filter((d) => !isNaN(d.getTime()));

    if (!validDates.length) return;

    const latestMs = Math.max(...validDates.map((d) => d.getTime()));
    const latest = new Date(latestMs);

    this.minDateTime = this.convertToDateTimeLocal(latest.toISOString());

    const startControl = this.ClosureForm.get("startTime");
    const current = startControl?.value ? new Date(startControl.value) : null;
    if (!current || current.getTime() < latestMs) {
      startControl?.setValue(this.minDateTime, { emitEvent: false });
    }

    this.previousStartTime =
      this.ClosureForm.get("startTime")?.value || this.minDateTime;
  }

  getPendingJobOrderCompletionList(estimateID: number, siteID: number): void {
    this.clouserService
      .getCompleteJobOrderList(estimateID, siteID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          //console.log("getPendingJobOrderCompletionList data",data);

          if (Array.isArray(data) && data.length > 0) {
            this.pendingJobOrderCompletionList = data[this.index];

            this.ClosureForm.get("JoNumber")?.setValue(
              this.pendingJobOrderCompletionList.JONumber
            );
            this.ClosureForm.get("AssignedTo")?.setValue(
              this.pendingJobOrderCompletionList.AssignedTo
            );

            //Added on 15/10/2025
            //this.repairItemList = data[this.index].RepairItemList || [];
            this.repairItemList = data.map((item) => ({
              ...item,
              IsEditable: false,
            }));

            // this.ClosureForm.get("startTime")?.setValue(
            //   formatToDateTimeLocal(this.pendingJobOrderCompletionList?.AssignedOn)
            // );

            //   console.log("closure form",this.ClosureForm.value)

            // this.ClosureForm.patchValue({
            //   startTime:
            //     this.pendingJobOrderCompletionList?.AssignedOn || ""
            // });

            // console.log("this.pendingJobOrderCompletionList",formatToDateTimeLocal(this.pendingJobOrderCompletionList.AssignedOn || ""));

            this.getReassignJobOrderList(
              4,
              this.pendingJobOrderCompletionList.StaffId,
              this.jobOrderData.EstimateDetailID,
              this.pendingJobOrderCompletionList.JONumber
            );
            this.getTimeSheet(
              this.pendingJobOrderCompletionList.StaffId,
              this.pendingJobOrderCompletionList.JONumber,
              this.EstimateDetailID
            );
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getPendingJobOrderCompletionList"
          );
        },
      });
  }

  getReassignJobOrderList(
    siteID: number = 4,
    staffId: number,
    EstimateDtlID: number,
    JONo: string
  ): void {
    // this.clouserService
    //   .getReassignJobOrderList(staffId, siteID, EstimateDtlID, JONo)
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe({
    //     next: (data) => {
    //       this.reassignJobOrderList = data;
    //     },
    //     error: (error) => {
    //       this.logger?.error(
    //         "Error occured ",
    //         error,
    //         this.constructor.name,
    //         "getReassignJobOrderList"
    //       );
    //     },
    //   });
  }

  getTimeSheet(
    staffId: number,
    JobNumber: string,
    EstimateDetailID: number
  ): void {
    this.clouserService
      .getTimeSheet(JobNumber, staffId, EstimateDetailID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.timeSheet = data;
            const lastItem = data[data.length - 1];

            this.ClosureForm.patchValue({
              startTime: this.convertToDateTimeLocal(lastItem?.ToTime),
            });

            this.minDateTime = this.convertToDateTimeLocal(lastItem?.ToTime);
            this.maxDateTime = this.getCurrentDateTimeLocal();

            this.previousStartTime = this.ClosureForm.get("startTime")?.value;
            this.previousEndTime = this.ClosureForm.get("endTime")?.value;

            this.timesheetCount = data.length;
            this.isCompleting = this.timesheetCount === 0;
          } else {
            this.timesheetCount = 0;
            this.isCompleting = true;
          }

          this.computeMinStartDateTime();
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "getTimeSheet"
          );
        },
      });
  }

  canInsert(): boolean {
    if (!this.ClosureForm.valid) return false;
    const timeSpent = this.ClosureForm.get("timeSpent")?.value;
    if (timeSpent === "00:00") return false;
    const start = this.ClosureForm.get("startTime")?.value;
    const end = this.ClosureForm.get("endTime")?.value;
    if (!start || !end) return false;

    const startDate = new Date(start);
    const endDate = new Date(end);
    const min = new Date(this.minDateTime);
    const max = new Date(this.maxDateTime);

    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return false;

    // start before min → invalid
    if (startDate < min) return false;

    // end before start → invalid
    if (endDate < startDate) return false;

    // end after now → invalid
    if (endDate > max) return false;

    return true;
  }

  setData() {
    this.closureSharedService.setData(this.pendingJobOrderCompletionList);
  }

  onCheckboxChange(event: any) {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.check = isChecked;
    if (isChecked) this.setData();
    else this.closureSharedService.removeDataByIndex(this.index);
  }

  ngOnDestroy(): void {
    clearInterval(this.timeRefreshInterval);
    this.destroy$.next();
    this.destroy$.complete();
  }

  convertToDateTimeLocal(input: string): string {
    const date = new Date(input);
    const pad = (n: number) => n.toString().padStart(2, "0");

    const yyyy = date.getFullYear();
    const MM = pad(date.getMonth() + 1);
    const dd = pad(date.getDate());
    const hh = pad(date.getHours());
    const mm = pad(date.getMinutes());

    return `${yyyy}-${MM}-${dd}T${hh}:${mm}`;
  }

  getCurrentDateTimeLocal(): string {
    const now = new Date();
    const pad = (n: number) => n.toString().padStart(2, "0");

    const year = now.getFullYear();
    const month = pad(now.getMonth() + 1);
    const day = pad(now.getDate());
    const hours = pad(now.getHours());
    const minutes = pad(now.getMinutes());

    return `${year}-${month}-${day}T${hours}:${minutes}`;
  }

  onTimeInput(event: Event): void {
    const input = (event.target as HTMLInputElement).value;

    let cleaned = input.replace(/[^0-9:]/g, "");
    if (/^\d{3,4}$/.test(cleaned) && cleaned.indexOf(":") === -1) {
      cleaned = cleaned.slice(0, 2) + ":" + cleaned.slice(2);
    }

    if (cleaned.length > 5) {
      cleaned = cleaned.slice(0, 5);
    }
    this.Flag = "Manual";
    this.ClosureForm.patchValue({ timeSpent: cleaned });
  }

  timeFormatValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const valid = /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(control.value);
      return valid || control.value === "" ? null : { timeFormat: true };
    };
  }

  calculateDuration(): void {
    const start = this.ClosureForm.get("startTime")?.value;
    const end = this.ClosureForm.get("endTime")?.value;

    if (start && end) {
      const startDate = new Date(start);
      const endDate = new Date(end);

      const diffMs = endDate.getTime() - startDate.getTime();

      if (diffMs < 0) {
        this.ClosureForm.get("timeSpent")?.setValue("00:00");
        return;
      }

      const diffMins = Math.floor(diffMs / 60000);
      const hours = Math.floor(diffMins / 60);
      const minutes = diffMins % 60;

      const pad = (n: number) => n.toString().padStart(2, "0");
      const formatted = `${pad(hours)}:${pad(minutes)}`;

      this.ClosureForm.get("timeSpent")?.setValue(formatted);
    }
  }

  InsertTimeSheet(): void {
    const timeSheetDto: TimeSheetDTO = {
      EstimateDtlId: this.EstimateDetailID,
      ArtisanStartDate: this.ClosureForm.get("startTime")?.value,
      ArtisanEndDate: this.ClosureForm.get("endTime")?.value,
      TimeSpent: this.ClosureForm.get("timeSpent")?.value,
      StaffId: this.pendingJobOrderCompletionList.StaffId,
      CrtBy: this.userCrtBy.toString(),
      GeoId: 4,
      Flag: this.Flag,
      JONo: this.pendingJobOrderCompletionList.JONumber,
    };

    this.clouserService
      .InsertTimeSheet(timeSheetDto)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.getTimeSheet(
            this.pendingJobOrderCompletionList.StaffId,
            this.pendingJobOrderCompletionList.JONumber,
            this.EstimateDetailID
          );
          this.userSetTime = false;
        },
        error: (error) => {
          this.logger?.error(
            "Error occured ",
            error,
            this.constructor.name,
            "InsertTimeSheet"
          );
        },
      });
  }

  private resetTimesheetUIForNewAssignee(anchorISO?: string) {
    // 1) clear table + counters
    this.timeSheet = [];
    this.timesheetCount = 0;
    this.isCompleting = true;

    // 2) recompute bounds
    const anchor =
      anchorISO ||
      this.pendingJobOrderCompletionList?.AssignedOn ||
      this.jobOrderData?.CrtDate ||
      new Date().toISOString();

    this.minDateTime = this.convertToDateTimeLocal(anchor);
    this.maxDateTime = this.getCurrentDateTimeLocal();

    // 3) reset form fields
    this.ClosureForm.patchValue(
      {
        startTime: this.minDateTime,
        endTime: this.getCurrentDateTimeLocal(),
        timeSpent: "",
      },
      { emitEvent: false }
    );

    // 4) reset “previous” trackers to keep validation stable
    this.previousStartTime =
      this.ClosureForm.get("startTime")?.value || this.minDateTime;
    this.previousEndTime = this.ClosureForm.get("endTime")?.value || null;
  }

  dateTimeRangeValidator(startKey: string, endKey: string): ValidatorFn {
    return (group: AbstractControl): ValidationErrors | null => {
      const start = group.get(startKey)?.value;
      const end = group.get(endKey)?.value;

      if (!start || !end) return null;

      const startDate = new Date(start);
      const endDate = new Date(end);

      // Only return a group-level error; do not call setErrors on controls here.
      return endDate < startDate ? { beforeStart: true } : null;
    };
  }

  completeJobOrder() {
    const data: any = {
      EstimateId: this.EstimateID,
      JobOrderNo: this.pendingJobOrderCompletionList.JONumber,
      EstimateDtlID: this.EstimateDetailID,
    };

    this.clouserService
      .completeJobOrder(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const message =
            response.description || "Job order completed successfully.";
          const type = response.type === "ERROR" ? "error" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.route.navigate(["/container"]);
          this.containerService
            .addScreenEstimateStatus({
              estimateId: this.EstimateID,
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
          const message =
            error?.error?.description || "Failed to complete job order.";
          this.sharedService2.setStatusMessage(message, "error");
          this.route.navigate(["/container"]);
        },
      });
  }

  onDelete() {
    const data: any = {
      JONo: this.pendingJobOrderCompletionList.JONumber,
      StaffId: this.pendingJobOrderCompletionList.StaffId,
      EstimateDtlID: this.EstimateDetailID,
      EstimateId: this.EstimateID,
      remark: "",
    };

    this.clouserService
      .deleteJobOrder(data)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const message = response.description || "Deleted Successfully.";
          const type = response.type === "ERROR" ? "error" : "error";
          this.sharedService2.setStatusMessage(message, type);
          this.router.navigate(["/container"]);
        },
        error: (error) => {
          const message = error?.error?.description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
        },
      });
  }

  validateStartTime(): void {
    const startControl = this.ClosureForm.get("startTime");
    const endControl = this.ClosureForm.get("endTime");
    if (!startControl?.value) return;

    // Ensure min is defined
    if (!this.minDateTime) this.minDateTime = this.getCurrentDateTimeLocal();

    const start = new Date(startControl.value);
    const min = new Date(this.minDateTime);

    startControl.setErrors(null);

    if (isNaN(start.getTime()) || isNaN(min.getTime())) return;

    if (start.getTime() < min.getTime()) {
      if (this.previousStartTime) {
        startControl.setValue(this.previousStartTime, { emitEvent: false });
      }
      startControl.setErrors({ minTime: true });
      return;
    }

    if (endControl?.value) {
      const end = new Date(endControl.value);
      if (!isNaN(end.getTime()) && start.getTime() > end.getTime()) {
        if (this.previousStartTime) {
          startControl.setValue(this.previousStartTime, { emitEvent: false });
        }
        startControl.setErrors({ afterEnd: true });
        return;
      }
    }

    // Valid → remember as previous
    this.previousStartTime = startControl.value;
    this.calculateDuration();
  }

  validateEndTime(): void {
    const endControl = this.ClosureForm.get("endTime");
    const startControl = this.ClosureForm.get("startTime");
    if (!endControl?.value || !startControl?.value) return;

    this.maxDateTime = this.getCurrentDateTimeLocal();

    const end = new Date(endControl.value);
    const start = new Date(startControl.value);
    const max = new Date(this.maxDateTime);

    const prev = endControl.errors ?? {};

    const nextErrors: ValidationErrors = {};
    if (end.getTime() > max.getTime()) nextErrors["maxTime"] = true;
    if (end.getTime() < start.getTime()) nextErrors["beforeStart"] = true;

    // If we have any errors, set them; otherwise clear.
    Object.keys(nextErrors).length
      ? endControl.setErrors({ ...prev, ...nextErrors })
      : endControl.setErrors(null);
    endControl.markAsTouched();
    if (!endControl.errors) {
      this.previousEndTime = endControl.value;
      this.calculateDuration();
    }
  }

  getStaffDetails(): void {
    this.orderService.getStaffDetails(4).subscribe({
      next: (data) => {
        this.staffList = data;
      },
    });
  }

  getSpDetails(): void {
    this.orderService
      .getSpDetails(this.EstimateID)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.repairItemList = data.map((item) => ({
              ...item,
              IsEditable: false,
            }));
          }
        },
        error: (error) => {},
      });
  }

  onReAssignCheckboxChange(event: Event): void {
    const isChecked = (event.target as HTMLInputElement).checked;
    this.reassignFlag = isChecked;
  }

  onReassignClose(): void {
    this.reassignFlag = false;
  }

  openReassignPanel() {
    this.reassignFlag = true;
  }

  onReassignSuccess(newStaffId: number): void {
    const idNum = Number(newStaffId);
    const oldStaffId = Number(this.pendingJobOrderCompletionList?.StaffId);

    const setForm = (list: any[]) => {
      const assigned = list.find((s) => Number(s.Id) === idNum);
      this.ClosureForm.patchValue({
        AssignedToID: idNum,
        AssignedTo: assigned?.FullName ?? "",
      });
    };

    const afterStaffListReady = () => {
      // If staff changed → update local owner and clear the UI only
      if (idNum && idNum !== oldStaffId) {
        this.pendingJobOrderCompletionList.StaffId = idNum;

        // Pure UI reset (no server calls)
        this.resetTimesheetUIForNewAssignee(
          this.pendingJobOrderCompletionList?.AssignedOn ||
            this.jobOrderData?.CrtDate
        );

        // Optional: message so user knows UI cleared
        this.sharedService2.setStatusMessage(
          "Reassigned. Past timesheet hidden for the new assignee.",
          "success"
        );
      }

      // close panel
      this.reassignFlag = false;
    };

    if (this.staffList?.length) {
      setForm(this.staffList);
      afterStaffListReady();
    } else {
      this.orderService.getStaffDetails(4).subscribe({
        next: (data: any[]) => {
          this.staffList = Array.isArray(data) ? data : [];
          setForm(this.staffList);
          afterStaffListReady();
        },
        error: () => afterStaffListReady(), // still proceed locally
      });
    }
  }

  showDeletePrompt(): void {
    this.pendingDeleteRow = true;
  }

  confirmDelete(): void {
    this.pendingDeleteRow = false;
    this.onDelete();
  }

  cancelDelete(): void {
    this.clearDeletePrompt();
  }

  clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }
}
