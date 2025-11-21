import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Injector,
  OnInit,
  Output,
} from "@angular/core";
import { OldEstimationComponent } from "./old-estimation/old-estimation.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ApprovalService } from "../../services/approval.service";
import { Estimate, EstimateHeaderDto } from "./models/models.interface";
import { LoggerHolderMixin } from "../../../../shared/mixins/Logger.mixin";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router, ActivatedRoute } from "@angular/router";
import { share } from "rxjs";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { DamageReportingService } from "../damage-estimation/damage-reporting/service/damage-reporting.service";
import { UserUtil } from "../../../../shared/utils/userDetails.utils";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";
import { ContainerService } from "../../services/container.service";

@Component({
  selector: "app-approve-estimation",
  standalone: true,
  imports: [
    CommonModule,
    OldEstimationComponent,
    NzIconModule,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./approve-estimation.component.html",
  styleUrl: "./approve-estimation.component.css",
})
export class ApproveEstimationComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit
{
  showOldEstimations = false;
  EstimationID: number = 0;
  SiteID: number = 4;
  estimationData: Estimate | null = null;
  estimationForm!: FormGroup;
  private fb = inject(FormBuilder);
  private route = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private sharedService2 = inject(SharedDataService2);
  @Output() submitted = new EventEmitter<void>();
  @Output() goBack = new EventEmitter<void>();
  pendingDoNotRepair = false;
  @Output() statusMessage = new EventEmitter<{
    message: string;
    type: string;
  }>();
  confirmationMessage = "";
  pendingConfirmation = false;
  confirmationAction: "delete" | "notRepair" | null = null;
  statusType: "success" | "error" = "success";
  statusMessages: string | null = null;
  userCrtBy: any;
  estimateDoneBy: any[] = [];
  isApproving = false;
  EstimationStatus: any;

  constructor(
    public inject: Injector,
    private approvalService: ApprovalService,
    private damageReportingService: DamageReportingService,
    public containerService: ContainerService
  ) {
    super(inject);

    this.estimationForm = this.fb.group({
      EstimateID: [""],
      OperatorName: [""],
      EstimateType: [""],
      Number: [""],
      ContainerNo: [""],
      ISOSzType: [""],
      OPSSzType: [""],
      DamageCode: [""],
      DIMValue: [""],
      EIRNo: [""],
      InPhysicalTime: [""],
      CSCPlateNo: [""],
      ContMfgYear: [""],
      ContPayload: [0],
      ContTareWeight: [0],
      ACEPNo: [""],
      CurrencyCode: [""],
      LineLabourCharge: [0],
      LineMaterialCharge: [0],
      PartyLabourCharge: [0],
      PartyMaterialCharge: [0],
      TotalCharges: [0],
      EstimateStatus: [""],
      CrtByTokenID: [UserUtil.getUserDetailID()],
      CrtDate: [""],
      ToAddress: [""],
      ApproveBy: [""],
    });
  }

  ngOnInit(): void {
    this.activatedRoute.queryParams.subscribe((params: any) => {
      const containerId = params["id"];
      this.EstimationID = containerId;

      // === Restore approved state so buttons stay hidden after refresh ===
      const storeKey = `est-approved-${this.EstimationID}`;
      const stored = localStorage.getItem(storeKey);
      if (stored === "true") {
        this.containerService.approveStatus = true;
      }
      // ===================================================================
    });

    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userCrtBy = userDetails.ID;

    this.approvalService
      .getApprovalData(this.EstimationID, this.SiteID)
      .subscribe({
        next: (data) => {
          if (Array.isArray(data) && data.length > 0) {
            this.estimationData = data[0];
            this.EstimationStatus = this.estimationData?.["EstimateStatus"];
            this.estimationData &&
              this.estimationForm.patchValue(this.estimationData);
          }
        },
        error: (error) => {
          this.logger?.error("error", error, this.constructor.name, "ngOnInit");
        },
      });

    this.IsEstimateApproved();
    this.getEstimateDoneBy();
  }

  toggleOldEstimations() {
    this.showOldEstimations = !this.showOldEstimations;
  }

  getEstimateDoneBy() {
    this.damageReportingService
      .getEstimateDoneBy()
      .subscribe((response: any) => {
        this.estimateDoneBy = response || [];
        const curr = this.estimationForm.get("ApproveBy")?.value;
        if (curr === null || curr === undefined) {
          this.estimationForm.patchValue({ ApproveBy: "" });
        }
      });
  }

  onDelete() {
    const estiamteDto: EstimateHeaderDto = {
      estimateId: this.EstimationID,
      containerNo: this.estimationData?.ContainerNo || "",
      estimateStatus: "N",
      flag: "N",
      siteID: 4,
      isActive: true,
      approvedBy: this.estimationForm.get("ApproveBy")?.value,
      CrtBy: Number(this.userCrtBy),
    };

    this.approvalService.deleteEstimate(estiamteDto).subscribe({
      next: (response) => {
        const message = response.description || "Deleted Successfully.";
        const type = response.type === "ERROR" ? "error" : "error";
        this.sharedService2.setStatusMessage(message, type);

        // Clear persisted approved state (so buttons can reappear for new/other estimates)
        localStorage.removeItem(`est-approved-${this.EstimationID}`);
        this.containerService.approveStatus = false;

        this.route.navigate(["/container"]);
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
      },
    });
  }

  confirmDoNotRepair() {
    const estiamteDto: EstimateHeaderDto = {
      estimateId: this.EstimationID,
      containerNo: this.estimationData?.ContainerNo || "",
      estimateStatus: "N",
      flag: "N",
      siteID: this.SiteID,
      isActive: true,
      approvedBy: this.estimationForm.get("ApproveBy")?.value,
      CrtBy: Number(this.userCrtBy),
    };

    this.approvalService.updateStatus(estiamteDto).subscribe({
      next: (data) => {
        const message = "Marked as Not Repair.";
        this.sharedService2.setStatusMessage(message, "success");
        this.pendingDoNotRepair = false;

        // Clear persisted approved state
        localStorage.removeItem(`est-approved-${this.EstimationID}`);
        this.containerService.approveStatus = false;

        this.route.navigate(["/container"]);
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
        this.pendingDoNotRepair = false;
      },
    });
  }

  // Show confirmation before delete
  showDeleteConfirmation(): void {
    this.confirmationMessage =
      "Are you sure you want to delete this estimation ? ";
    this.pendingConfirmation = true;
    this.confirmationAction = "delete";
  }

  // Show confirmation before marking as not repair
  doNotRepair(): void {
    this.confirmationMessage = "Do you want to mark this as Not Repair ? ";
    this.pendingConfirmation = true;
    this.confirmationAction = "notRepair";
  }

  // Handle confirmation
  confirmAction(): void {
    this.pendingConfirmation = false;

    if (this.confirmationAction === "delete") {
      this.onDelete();
    } else if (this.confirmationAction === "notRepair") {
      this.confirmDoNotRepair();
    }

    this.confirmationAction = null;
  }

  // Cancel confirmation
  cancelAction(): void {
    this.pendingConfirmation = false;
    this.confirmationAction = null;
  }

  emailApprove() {
    this.route.navigate(["/container/email-approve"], {
      queryParams: { estimateId: this.EstimationID },
    });
  }

  reEstimate() {
    const estiamteDto: EstimateHeaderDto = {
      estimateId: this.EstimationID,
      containerNo: this.estimationData?.ContainerNo || "",
      estimateStatus: "R",
      flag: "R",
      siteID: 4,
      isActive: true,
      approvedBy: UserUtil.getUserDetailID()?.toString(),
      //approvedBy:this.estimationForm.get("ApproveBy")?.value,
      CrtBy: Number(UserUtil.getUserDetailID()),
    };

    this.approvalService.updateStatus(estiamteDto).subscribe({
      next: (response) => {
        const message = response.description || "Estimation is Approved.";
        const type = response.type === "ERROR" ? "error" : "success";
        this.sharedService2.setStatusMessage(message, type);
        this.goBack.emit();

        // Clear persisted approved state on re-estimate
        localStorage.removeItem(`est-approved-${this.EstimationID}`);
        this.containerService.approveStatus = false;

        this.containerService
          .addScreenEstimateStatus({
            estimateId: this.EstimationID,
            screenName: "DamageReporting",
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
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
      },
    });
  }

  approve() {
    if (this.isApproving) return;
    this.isApproving = true;
    this.statusMessages = null;

    const estiamteDto: EstimateHeaderDto = {
      estimateId: this.EstimationID,
      containerNo: this.estimationData?.ContainerNo || "",
      estimateStatus: "D",
      flag: "A",
      siteID: 4,
      isActive: true,
      approvedBy: this.estimationForm.get("ApproveBy")?.value,
      CrtBy: Number(this.userCrtBy),
    };

    this.approvalService.updateStatus(estiamteDto).subscribe({
      next: (response) => {
        const msg =
          response?.messages?.[0]?.description ??
          response?.description ??
          "Unknown response.";
        const isError =
          response?.success === false ||
          (response?.messages?.[0]?.type ?? "").toUpperCase() === "ERROR";

        if (isError) {
          this.statusType = "error";
          this.statusMessages = msg || "Approval failed.";
          this.isApproving = false;
          return;
        }

        this.statusType = "success";
        this.statusMessages = msg || "Estimation is Approved.";

        // === Hide buttons now and keep them hidden across refresh ===
        this.containerService.approveStatus = true;
        localStorage.setItem(`est-approved-${this.EstimationID}`, "true");
        // ============================================================

        this.submitted.emit();

        this.containerService
          .addScreenEstimateStatus({
            estimateId: this.EstimationID,
            screenName: "WorkJobOrder",
            userId: Number(this.userCrtBy),
            siteId: 4,
          })
          .subscribe({
            next: () => {},
            error: () => {},
          });

        this.isApproving = false;
      },
      error: (error) => {
        const msg =
          error?.error?.messages?.[0]?.description ||
          error?.error?.description ||
          error?.message ||
          "Something went wrong.";
        this.statusType = "error";
        this.statusMessages = msg;
        this.isApproving = false;
      },
    });
  }

  fillEstimateDoneBy(event: any) {
    this.estimationForm.get("ApproveBy")?.setValue(event.target.value);
  }

  printEstimate() {
    this.activatedRoute.queryParams.subscribe((params) => {
      this.EstimationID = params["id"];
    });
    const estimateId = Number(this.EstimationID);
    const siteId = 4;
    this.damageReportingService.printEstimate(estimateId, siteId);
  }

  IsEstimateApproved() {
    this.containerService.IsEstimateApproved(this.EstimationID);
  }
}
