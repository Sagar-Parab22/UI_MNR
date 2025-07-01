import { Component, ElementRef, inject, Input, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { MastersService } from "../../../../masters/services/masters.service";
import { ContainerService } from "../../../services/container.service";
import { TabsComponent } from "../../../tabs/tabs.component";
import { CommonModule } from "@angular/common";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { UploadImageComponent } from "../../../tabs/damage-estimation/damage-reporting/upload-image/upload-image.component";
import { SharedService } from "../../../tabs/damage-estimation/damage-reporting/service/Estimation-DataShare.service";
import { SharedDataType } from "../../../tabs/damage-estimation/models/damage-reporting.interface";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { ContainerDataService } from "../../../services/container-data.service";
import { EstimationStateService } from "../../../tabs/damage-estimation/damage-reporting/service/estimation-state.service";

@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [
    CommonModule,
    TabsComponent,
    NzIconModule,
    ReactiveFormsModule,
    UploadImageComponent,
    StatusMessageComponent,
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
  ) { }
  router = inject(Router);
  @Input() containerData!: any;
  fileUploaded: File | null = null;
  base64Image: string = "";
  previewUrl: string | ArrayBuffer | null = null;
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  imageOfDamageContainer: string | null = null;
  currencyCodeList: any[] = [];
  CurrencyId: number = 0;
  CommentText: string = "";
  selectedFiles: File[] = [];
  damageForm: FormGroup = new FormGroup({});
  containerDataService = inject(ContainerDataService);
  estimateService = inject(EstimationStateService);
  fb = inject(FormBuilder);
  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.depotContainerId = params["id"];
    });

    this.containerService.getContainerById(this.depotContainerId).subscribe(
      (data: any) => {
        this.depotContainer = data[0];
        this.containerData = data[0];
        this.containerDataService.sendContainerID(data[0].OperatorId);
        this.sendData();
      },
      (error: any) => {
        console.error("Error fetching component data:", error);
      }
    );
    this.initialiseForm();
    this.getCurrencies();
  }



  initialiseForm() {
    this.damageForm = this.fb.group({
      currencyCode: [null],
      comments: [''],
    })
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.selectedFiles = Array.from(input.files);
    }
  }
  getCurrencies() {
    this.containerService.getCurrency().subscribe({
      next: (res: any) => {
        this.currencyCodeList = res;
        // console.log("currencyCodeList", this.currencyCodeList);
        this.damageForm.patchValue({
          currencyCode: this.currencyCodeList[0]?.CurrencyId || null,
        });
        this.estimateService.updateEstimationState({
          dmCurrencyId: this.damageForm.value.currencyCode,
          Comments: this.damageForm.value.comments,
        })

      },
      error: (err: any) => {
        console.log(err);
      },
    });

  }


  onUpload(): void {
    if (this.selectedFiles.length === 0) return;

    for (const file of this.selectedFiles) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        const base64String = (reader.result as string).split(",")[1];
        const body = {
          image: base64String, // key: 'image', value: base64 string
        };

        this.containerService
          .uploadImage(base64String, this.containerData.ID)
          .subscribe({
            next: (response: any) => {
            },
            error: (err: any) => {
              console.error("Upload error:", err);
            },
          });
      };
      reader.readAsDataURL(file);
    }
    this.selectedFiles = [];
  }

  onViewDamageImages(): void {
    // Navigate to the damage images view or open a modal
    // Example: this.router.navigate(['/damage-images']);
    this.getImageOfDamageContainer();
    alert("View Damage Images clicked!");
  }

  onCurrencyCodeChange(event: any) {
    console.log("Selected Currency Code:", event.CurrencyId);
    this.CurrencyId = event.CurrencyId;
    this.estimateService.updateEstimationState({
      dmCurrencyId: event.CurrencyId,
      Comments: "",//this.damageForm.value.comments,
    })
  }

  getImageOfDamageContainer(): void {
    this.containerService
      .getImageOfDamageContainer(this.containerData.ID)
      .subscribe(
        (response: any) => {
          const base64Data = response[0]?.BPhoto;

          if (base64Data && base64Data.length > 100) {
            this.imageOfDamageContainer =
              "data:image/jpeg;base64," + base64Data;
          } else {
            console.warn("Invalid or empty base64 data");
            this.imageOfDamageContainer = null;
          }
        },
        (error) => {
          console.error("Error fetching image:", error);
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
      IsStandAlone: false,
    };
    this.sharedService?.setData(data);
  }

  back() {
    this.router.navigate(["/container/depot"]);
  }
}
