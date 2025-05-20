import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LogClass } from "../../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { AddPartService } from "../service/Add-Part.service";
import { PartCodeService } from "../service/Estimation-DataShare.service";
import { PartNumberUOMData, PartTypeData } from "../damage-reporting.interface";
import { NgFor } from "@angular/common";

@LogClass()
@Component({
  selector: "app-add-part",
  standalone: true,
  imports: [NzIconModule, NgFor],
  templateUrl: "./add-part.component.html",
  styleUrl: "./add-part.component.css",
})
export class AddPartComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) {}
    }
  )
  implements OnInit, OnDestroy
{
  @Input() partIndex!: number;
  private destroy$ = new Subject<void>();
  PartCodeList: PartTypeData[];
  receivedData: any;
  PartNumberUOMList: PartNumberUOMData[];

  constructor(
    public inject: Injector,
    private addPartService: AddPartService,
    private partCodeSharedService: PartCodeService
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.getSharedData();
    this.getPartCode();
    this.getPartUOM();
  }

  getSharedData() {
    this.partCodeSharedService.sharedData$
      .pipe(takeUntil(this.destroy$))
      .subscribe({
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

  getPartCode() {
    let siteID: number = 4;
    let MfgID: string = "";
    let OperatorID: number = this.receivedData?.OperatorId;
    let RepairModeCode: string = this.receivedData?.RepairModeCode;

    this.addPartService
      .getPartCode(siteID, OperatorID, MfgID, RepairModeCode)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          const partNoIndex = this.partIndex + 1;
          const partNoKey = `partNo${partNoIndex}`;
          const partIdKey = `partId${partNoIndex}`;

          const result = data.map((item: { [x: string]: any }) => {
            return {
              partNo: item[partNoKey],
              partId: item[partIdKey],
            };
          });

          this.PartCodeList = result;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getPartCode"
          );
        },
      });
  }

  getPartUOM() {
    this.addPartService
      .getPartNumberUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.PartNumberUOMList = data;
        },
        error: (error) => {
          this.logger?.error(
            "Error Occured",
            error,
            this.constructor.name,
            "getPartUOM"
          );
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
