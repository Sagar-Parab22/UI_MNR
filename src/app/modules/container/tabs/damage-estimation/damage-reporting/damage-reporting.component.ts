import { Component, Injector, OnDestroy, OnInit } from "@angular/core";
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from "./add-part/add-part.component";
import { CommonModule } from "@angular/common";
import { EstimationListComponent } from "./estimation-list/estimation-list.component";
import { Subject, takeUntil } from "rxjs";
import { LocationCode } from "./estiamtion-list.interface";
import { DamageReportingService } from "./service/damage-reporting.service";
import { LoggerHolderMixin } from "../../../../../shared/mixins/Logger.mixin";
import { LogClass } from "../../../../../shared/utils/logger";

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

  constructor(
    public inject: Injector,
    private damage_reporting: DamageReportingService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.getLocationCode();
  }

  addPartComponent() {
    this.parts.push(this.parts.length);
  }

  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }

  getLocationCode() {
    let siteID: number = 4;
    let LocationCode: string = "";

    this.damage_reporting
      .getLocationCode(siteID, LocationCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          debugger;
          this.LocationCodeList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getLocationCode"
          );
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
