import { CommonModule } from "@angular/common";
import {
  Component,
  ElementRef,
  inject,
  Injector,
  Input,
  input,
  OnDestroy,
  OnInit,
  ViewChild,
} from "@angular/core";
import { TabsComponent } from "../../../tabs/tabs.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { FormBuilder, FormGroup,ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { Subject, takeUntil } from "rxjs";
import { LogClass } from "../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { SharedService } from "../../../tabs/damage-estimation/damage-reporting/service/Estimation-DataShare.service";
import { IndexDbServiceService } from "../../../tabs/damage-estimation/damage-reporting/service/index-db-service.service";
import { UploadImageComponent } from "../../../tabs/damage-estimation/damage-reporting/upload-image/upload-image.component";
import { SharedDataType } from "../../../tabs/damage-estimation/models/damage-reporting.interface";
import { ContainerDataService } from "../../../services/container-data.service";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";
import { EstimationStateService } from "../../../tabs/damage-estimation/damage-reporting/service/estimation-state.service";
@LogClass()
@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [
    CommonModule,
    TabsComponent,
    UploadImageComponent,
    NzIconModule,
    ReactiveFormsModule,
    UploadImageComponent,
    SearchableDropdownComponent
  ],
  templateUrl: "./view-container.component.html",
  styleUrl: "./view-container.component.css",
})
export class ViewContainerComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  showForm: boolean = true;
  containerID: string | undefined = "";
  ContainerNo: string | undefined = "";
  containerId!: number;
  selectedFileName: string = "";
  isFileSelected: boolean = false;
  imageOfDamageContainer: string | null = null;

  currencyCodeList: any[] = [];
  CurrencyId: number = 0;
  CommentText: string ="";

  private route: ActivatedRoute = inject(ActivatedRoute);
  private containerService = inject(ContainerService);
  private destroy$ = new Subject<void>();
  @Input() containerData!: any;
  fileUploaded: File | null = null;
  base64Image: string = "";
  previewUrl: string | ArrayBuffer | null = null;
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;
  damageForm: FormGroup= new FormGroup({});
  estimateService = inject(EstimationStateService);
  containerDataService = inject(ContainerDataService);
  fb = inject(FormBuilder);
  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private router: Router,
    private indexdbService: IndexDbServiceService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.initialiseForm();
    this.getByContainer();
    this.getCurrencies();
    this.damageForm.get('comments')?.valueChanges.subscribe(value => {
      console.log('Comments changed:', value);

      this.CommentText = value;
      this.estimateService.updateEstimationState({
        Comments: value,
        dmCurrencyId: this.CurrencyId,
      })
      // You can also call any method or update a variable here
    });
   
  }
  initialiseForm() {
    this.damageForm= this.fb.group({
      currencyCode: [null],
      comments: [''],
    })

   
  }

  onCurrencyCodeChange(event: any) {
    console.log("Selected Currency Code:", event.CurrencyId);
    this.CurrencyId = event.CurrencyId;
    this.estimateService.updateEstimationState({
      dmCurrencyId: event.CurrencyId,
      Comments: this.damageForm.value.comments,
    })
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

     // Add this line to log the currencyCodeList array

   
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

  /////////////////////// new code ///////////////////////
  selectedFiles: File[] = [];

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.selectedFiles = Array.from(input.files);
    }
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

  /////////////////////// new code ///////////////////////

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      this.ContainerNo = params["id"];
      if (Number(this.ContainerNo) > 0) {
        this.containerService
          .getByContainer(this.ContainerNo, "true")
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: async (data: any) => {
            //  console.log("operatorId", data[0].OperatorId);
              this.containerDataService.sendContainerID(data[0].OperatorId);

              this.containerData = data[0];
              this.containerData.PendingEstimationCompletion =
                this.containerData?.["PendingEstimationCompletion"] || [];
              try {
                await this.indexdbService.addData(
                  "T_Container",
                  "MNRKey",
                  this.containerData
                );
                this.sendData();
              } catch (error) {
                console.error("Error saving to IndexDB:", error);
              }
            },
            error: (error) => {
              this.logger?.error(
                "Error occured : ",
                error,
                this.constructor.name,
                "getByContainer"
              );
            },
          });
      }
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  sendData() {
    const data: SharedDataType = {
      OperatorID: this.containerData?.OperatorId,
      EstimationID: Number(this.containerID) ?? 0,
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
      IsStandAlone: true,
    };
    this.sharedService?.setData(data);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  back() {
    this.router.navigate(["container"]);
  }
}
