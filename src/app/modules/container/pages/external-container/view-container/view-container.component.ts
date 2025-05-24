import { CommonModule } from "@angular/common";
import {
  Component,
  inject,
  Injector,
  Input,
  input,
  OnDestroy,
  OnInit,
} from "@angular/core";
import { TabsComponent } from "../../../tabs/tabs.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { Subject, takeUntil } from "rxjs";
import { SharedDataType } from "../../../tabs/damage-estimation/damage-reporting/damage-reporting.interface";
import { LogClass } from "../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { SharedService } from "../../../tabs/damage-estimation/damage-reporting/service/Estimation-DataShare.service";
import { IndexDbServiceService } from "../../../tabs/damage-estimation/damage-reporting/service/index-db-service.service";

@LogClass()
@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [CommonModule, TabsComponent, NzIconModule, ReactiveFormsModule],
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

  private route: ActivatedRoute = inject(ActivatedRoute);
  private containerService = inject(ContainerService);
  private destroy$ = new Subject<void>();
  @Input() containerData!: any;

  constructor(
    public inject: Injector,
    private sharedService: SharedService,
    private router: Router,
    private indexdbService: IndexDbServiceService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.getByContainer();
  }

  getByContainer(): void {
    debugger;
    this.route.queryParams.subscribe((params) => {
      this.ContainerNo = params["id"];
      if (Number(this.ContainerNo) > 0) {
        this.containerService
          .getByContainer(this.ContainerNo)
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: async (data: any) => {
              this.containerData = data[0];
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
      EstimationNo: this.containerData?.EstimationNo || "",
      EstimateDoneBy: this.containerData?.EstimateDoneBy || "",
      CSCPlateNo: this.containerData?.CSCPlateNo || "",
      ManfMonthYr: this.containerData?.ManfMonthYr || "",
      ContPayLoad: this.containerData?.ContPayLoad || 0,
      ContTareWt: this.containerData?.ContTareWt || 0,
      ACEPNo: this.containerData?.ACEPNo || "",
      MfgId: this.containerData?.MfgId || "",
      MFgName: this.containerData?.MFgName || "",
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
