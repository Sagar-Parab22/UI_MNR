import { Component, Injector, OnDestroy, OnInit } from "@angular/core";
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from "./add-part/add-part.component";
import { CommonModule } from "@angular/common";
import { EstimationListComponent } from "./estimation-list/estimation-list.component";
import { async, firstValueFrom, Subject, takeUntil } from "rxjs";
import {
  ComponentCodeType,
  DamageType,
  LocationCode,
  PartCodeSharedType,
  RepairItem,
  RepairType,
  ResponsibleType,
  SharedDataType,
  UOMType,
} from "./damage-reporting.interface";
import { DamageReportingService } from "./service/damage-reporting.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { LogClass } from "../../../../../shared/utils/logger";
import {
  PartCodeService,
  SharedService,
} from "./service/Estimation-DataShare.service";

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
  RepairModeCodeDataList: RepairItem[];
  receivedData: SharedDataType | null = null;

  constructor(
    public inject: Injector,
    private damage_reporting: DamageReportingService,
    private sharedService: SharedService,
    private partCodeService: PartCodeService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    (async () => {
      await this.getLocationCode();
      await this.getDamageType();
      await this.getRepairType();
      await this.getResponsible();
      await this.getUOM();
    })();
  }

  addPartComponent() {
    this.parts.push(this.parts.length);
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  async getLocationCode(): Promise<void> {
    let siteID: number = 4;
    let LocationCode: string = "";

    try {
      const data = await this.damage_reporting.getLocationCode(
        siteID,
        LocationCode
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

  async getDamageType(): Promise<void> {
    let DamageType: string = "";

    try {
      const data = await this.damage_reporting.getDamageType(DamageType);

      this.DamageTypeList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getDamageType"
      );
    }
  }

  async getRepairType(): Promise<void> {
    let RepairTypeItem: string = "";

    try {
      const data = await this.damage_reporting.getRepairType(RepairTypeItem);

      this.RepairTypeList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getRepairType"
      );
    }
  }

  async getResponsible(): Promise<void> {
    let LovType: string = "Responsible";

    try {
      const data = await this.damage_reporting.GetResponsible(LovType);

      this.ReponsibleList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getResponsible"
      );
    }
  }

  async getUOM(): Promise<void> {
    try {
      const data = await this.damage_reporting.GetUOM();

      this.UOMList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getUOM"
      );
    }
  }

  async getComponentCode(event: Event): Promise<void> {
    const selectElement = event.target as HTMLSelectElement;
    const LocationCode =
      selectElement.options[selectElement.selectedIndex].text;

    let SiteID: number = 4;
    let ComponentCode: string = "";

    try {
      const data = await this.damage_reporting.GetComponentCode(
        SiteID,
        LocationCode,
        ComponentCode
      );

      this.ComponentCodeList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getComponentCode"
      );
    }
  }

  async getRepairModeCode(event: Event): Promise<void> {
    const selectElement = event.target as HTMLSelectElement;
    const LocationCode =
      selectElement.options[selectElement.selectedIndex].text;

    let Text: string = "";
    const isLiveRefer = "";
    let OperatorCode: number = this.receivedData?.OperatorID ?? 0;
    let EstimateId: number = this.receivedData?.EstimationID ?? 0;
    let SiteID: number = 4; //TODO

    try {
      const data = await this.damage_reporting.GetRepairModeCode(
        OperatorCode,
        Text,
        isLiveRefer,
        EstimateId,
        LocationCode,
        SiteID
      );

      debugger
      this.RepairModeCodeDataList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getRepairModeCode"
      );
    }
  }

  async fillLocationCodeDependent(event: Event) : Promise<void> {
    (async () => {
      await this.getComponentCode(event);
      await this.getSharedData();
      await this.getRepairModeCode(event);
    })();
  }

  async SetOnReapirModeCodeChange(event: Event) : Promise<void> {
    (async () => {
      await this.setPartCodeData(event);
    })();
  }

  async setPartCodeData(event: Event) : Promise<void> {
    try {
      const selectElement = event.target as HTMLSelectElement;
      const ReapirModeCode =
        selectElement.options[selectElement.selectedIndex].text;

      const data: PartCodeSharedType = {
        OperatorId: this.receivedData?.OperatorID,
        RepairModeCode: ReapirModeCode ?? "",
      };

      await this.partCodeService?.setData(data);
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "setPartCodeData"
      );
    }
  }

  async getSharedData() {
    try {
      this.receivedData = await firstValueFrom(
        this.sharedService.sharedData$.pipe(takeUntil(this.destroy$))
      );
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getSharedData"
      );
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
