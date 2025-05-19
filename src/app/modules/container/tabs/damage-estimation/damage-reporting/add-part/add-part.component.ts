import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LogClass } from "../../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { firstValueFrom, Subject, takeUntil } from "rxjs";
import { AddPartService } from "../service/Add-Part.service";
import { PartCodeService } from "../service/Estimation-DataShare.service";
import { PartCodeSharedType } from "../damage-reporting.interface";

@LogClass()
@Component({
  selector: "app-add-part",
  standalone: true,
  imports: [NzIconModule],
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
  PartCodeList: any[];
  receivedData : any;

  constructor(public inject: Injector, private addPartService: AddPartService,private partCodeSharedService : PartCodeService) {
    super(inject);
  }

  ngOnInit(): void {
    (async () => {
      await this.getSharedData();
      await this.getPartCode();
    })();
  }

  async getSharedData() {
    try {
      this.receivedData = await firstValueFrom(
        this.partCodeSharedService.sharedData$.pipe(takeUntil(this.destroy$))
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


  async getPartCode(): Promise<void> {
    let siteID: number = 4;
    let MfgID: string = "";
    let OperatorID: number = this.receivedData?.OperatorId;
    let RepairModeCode: string = this.receivedData?.RepairModeCode;

    try {
      const data = await this.addPartService.getPartCode(
        siteID,
        OperatorID,
        MfgID,
        RepairModeCode
      );
      debugger;
      this.PartCodeList = data;
    } catch (error) {
      this.logger?.error(
        "Error Occured",
        error,
        this.constructor.name,
        "getPartCode"
      );
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
