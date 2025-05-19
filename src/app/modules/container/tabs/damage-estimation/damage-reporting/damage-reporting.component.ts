import { Component, Injector, OnDestroy, OnInit } from "@angular/core";
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from "./add-part/add-part.component";
import { CommonModule } from "@angular/common";
import { EstimationListComponent } from "./estimation-list/estimation-list.component";
import { firstValueFrom, Subject, takeUntil } from "rxjs";
import {
  ComponentCodeType,
  DamageType,
  LocationCode,
  RepairItem,
  RepairType,
  ResponsibleType,
  SharedDataType,
  UOMType,
} from "./damage-reporting.interface";
import { DamageReportingService } from "./service/damage-reporting.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { LogClass } from "../../../../../shared/utils/logger";
import { SharedService } from "./service/Estimation-DataShare.service";

@LogClass()
@Component({
  selector: "app-damage-reporting",
  standalone: true,
  imports: [
    CommonModule,
    UploadImageComponent,
    AddPartComponent,
    EstimationListComponent,
  ],
  templateUrl: "./damage-reporting.component.html",
  styleUrl: "./damage-reporting.component.css",
})
export class DamageReportingComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnDestroy, OnInit
{
  parts: number[] = [];
  private destroy$ = new Subject<void>();
  LocationCodeList: LocationCode[];
  RepairModeCodeList: string[];
  DamageTypeList: DamageType[];
  RepairTypeList: RepairType[];
  ReponsibleList: ResponsibleType[];
  UOMList: UOMType[];
  ComponentCodeList: ComponentCodeType[];
  RepairModeCodeDataList : RepairItem[];
  receivedData: SharedDataType | null = null;

  constructor(
    public inject: Injector,
    private damage_reporting: DamageReportingService,
    private sharedService: SharedService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    (async () => {
      await this.getLocationCode();
      this.getDamageType();
      this.getRepairType();
      this.getResponsible();
      this.getUOM();
    })();
  }

  addPartComponent() {
    this.parts.push(this.parts.length);
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  // getLocationCode() {
  //   let siteID: number = 4;
  //   let LocationCode: string = "";

  //   this.damage_reporting
  //     .getLocationCode(siteID, LocationCode)
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe({
  //       next: (data: any) => {
  //         this.LocationCodeList = data;
  //       },
  //       error: (error) => {
  //         this.logger?.error(
  //           "Error Occured",
  //           error,
  //           this.constructor.name,
  //           "getLocationCode"
  //         );
  //       },
  //     });
  // }

  async getLocationCode(): Promise<void> {
    let siteID: number = 4;
    let LocationCode: string = "";
  
    try {
      const data = await firstValueFrom(
        this.damage_reporting
          .getLocationCode(siteID, LocationCode)
          .pipe(takeUntil(this.destroy$))
      );
      this.LocationCodeList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getLocationCode"
      );
    }
  }

  getDamageType() {
    let DamageType: string = "";

    this.damage_reporting
      .getDamageType(DamageType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.DamageTypeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getDamageType"
          );
        },
      });
  }

  getRepairType() {
    let RepairTypeItem: string = "";

    this.damage_reporting
      .getRepairType(RepairTypeItem)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairTypeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getRepairType"
          );
        },
      });
  }

  getResponsible() {
    let LovType: string = "Responsible";

    this.damage_reporting
      .GetResponsible(LovType)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ReponsibleList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getResponsible"
          );
        },
      });
  }

  getUOM() {
    this.damage_reporting
      .GetUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          debugger;
          this.UOMList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getUOM"
          );
        },
      });
  }

  getComponentCode(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const LocationCode =
      selectElement.options[selectElement.selectedIndex].text;

    let SiteID: number = 4;
    let ComponentCode: string = "";

    this.damage_reporting
      .GetComponentCode(SiteID, LocationCode, ComponentCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.ComponentCodeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getComponentCode"
          );
        },
      });
  }

  getRepairModeCode(event: Event) {
    const selectElement = event.target as HTMLSelectElement;
    const LocationCode =
      selectElement.options[selectElement.selectedIndex].text;

    let Text: string = "";
    const isLiveRefer = "";
    let OperatorCode: number = this.receivedData?.OperatorID ?? 0;
    let EstimateId: number = this.receivedData?.EstimationID ?? 0;
    let SiteID : number = 4 //TODO

    this.damage_reporting
      .GetRepairModeCode(
        OperatorCode,
        Text,
        isLiveRefer,
        EstimateId,
        LocationCode,SiteID
      )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.RepairModeCodeDataList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getRepairModeCode"
          );
        },
      });
  }

  fillLocationCodeDependent(event: Event) {
    this.getComponentCode(event);
    this.getSharedData();
    this.getRepairModeCode(event);
  }

  async  getSharedData() {
    this.sharedService.sharedData$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (data) => {
        this.receivedData = data;
      },
      error: (error) => {
        this.logger?.error(
          "Error Occured",
          error,
          this.constructor.name,
          "getSharedData"
        );
      },
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
