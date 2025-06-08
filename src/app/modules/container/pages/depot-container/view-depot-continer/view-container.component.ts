import { Component, ElementRef, inject, Input, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { MastersService } from "../../../../masters/services/masters.service";
import { ContainerService } from "../../../services/container.service";
import { TabsComponent } from "../../../tabs/tabs.component";
import { CommonModule } from "@angular/common";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { UploadImageComponent } from "../../../tabs/damage-estimation/damage-reporting/upload-image/upload-image.component";
import { SharedService } from "../../../tabs/damage-estimation/damage-reporting/service/Estimation-DataShare.service";
import { SharedDataType } from "../../../tabs/damage-estimation/models/damage-reporting.interface";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [
    CommonModule,
    TabsComponent,
    NzIconModule,
    ReactiveFormsModule,
    UploadImageComponent,
    StatusMessageComponent
  ],
  templateUrl: "./view-container.component.html",
  styleUrl: "./view-container.component.css",
})
export class ViewDepotContainerComponent {
  depotContainer: any;

  depotContainerId: string;
  route = inject(ActivatedRoute);
  constructor(
    private containerService: ContainerService,
    private sharedService: SharedService
  ) {}
  router = inject(Router);
  @Input() containerData!: any;
  fileUploaded: File | null = null;
  base64Image: string = "";
  previewUrl: string | ArrayBuffer | null = null;
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.depotContainerId = params["id"];
    });

    this.containerService.getContainerById(this.depotContainerId).subscribe(
      (data: any) => {
        this.depotContainer = data[0];
        this.containerData = data[0];
        this.sendData();
      },
      (error: any) => {
        console.error("Error fetching component data:", error);
      }
    );
  }

  sendData() {
    const data: SharedDataType = {
      OperatorID: this.containerData?.OperatorId,
      EstimationID: Number(this.depotContainerId) ?? 0,
      EstimateNo: this.containerData?.EstimateNo || "",
      EstimateDoneBy: this.containerData?.EstimateDoneBy || "",
      CSCPlateNo: this.containerData?.CSCPlateNo || "",
      ManfMonthYr: this.containerData?.ManfMonthYr || "",
      ContPayLoad: this.containerData?.ContPayLoad || 0,
      ContTareWt: this.containerData?.ContTareWt || 0,
      ACEPNo: this.containerData?.ACEPNo || "",
      MfgId: this.containerData?.MfgId || "",
      MFgName: this.containerData?.MFgName || "",
      ContainerNo: this.containerData?.ContainerNo || "",
      IsStandAlone: "false",
    };
    this.sharedService?.setData(data);
  }

  back() {
    this.router.navigate(["/container/depot"]);
  }
}
