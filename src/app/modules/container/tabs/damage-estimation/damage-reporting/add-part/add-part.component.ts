import { Component, Injector, Input, OnDestroy, OnInit } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LogClass } from "../../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { AddPartService } from "../service/Add-Part.service";
import { PartCodeService } from "../service/Estimation-DataShare.service";
import { MaxQtyData, PartNumberUOMData, PartTypeData } from "../damage-reporting.interface";
import { CommonModule, NgFor } from "@angular/common";
import { catchError, finalize } from 'rxjs/operators';
import { SearchableDropdownComponent } from "../../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";

@LogClass()
@Component({
  selector: "app-add-part",
  standalone: true,
  imports: [
    NzIconModule, 
    NgFor, 
    CommonModule,
    SearchableDropdownComponent
  ],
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
  PartCodeList: PartTypeData[] = [];
  receivedData: any;
  MaxQty: MaxQtyData[] = [];
  PartNumberUOMList: PartNumberUOMData[] = [];
  maxQty: number = 0;
  isMaxQtyDisabled: boolean = true;
  isLoading: boolean = false;
  errorMessage: string = '';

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
          // Refresh part code list when shared data changes
          if (data) {
            this.getPartCode();
          }
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getSharedData"
          );
        },
      });
  }

  getPartCode() {
    if (!this.receivedData?.OperatorId) {
      this.PartCodeList = [];
      return;
    }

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

          this.PartCodeList = result || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getPartCode"
          );
          this.PartCodeList = [];
        },
      });
  }

  getPartUOM() {
    this.addPartService
      .getPartNumberUOM()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.PartNumberUOMList = data || [];
        },
        error: (error) => {
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "getPartUOM"
          );
          this.PartNumberUOMList = [];
        },
      });
  }

  GetMaxQty(selectedItem: any) {
    this.isLoading = true;
    this.errorMessage = '';
    const partDtlId: number = selectedItem?.partId;

    if (!partDtlId) {
      this.isLoading = false;
      this.maxQty = 0;
      this.isMaxQtyDisabled = true;
      return;
    }

    this.addPartService
      .getMaxQty(partDtlId)
      .pipe(
        takeUntil(this.destroy$),
        catchError(error => {
          this.errorMessage = 'Failed to load maximum quantity. Please try again.';
          this.logger?.error(
            "Error Occurred",
            error,
            this.constructor.name,
            "GetMaxQty"
          );
          this.maxQty = 0;
          this.isMaxQtyDisabled = true;
          throw error;
        }),
        finalize(() => {
          this.isLoading = false;
        })
      )
      .subscribe({
        next: (data: any) => {
          this.MaxQty = data || [];
          if (data && data.length > 0) {
            const firstItem = this.MaxQty[0];
            this.maxQty = firstItem.MaxQty;
            this.isMaxQtyDisabled = false;
          } else {
            this.maxQty = 0;
            this.isMaxQtyDisabled = true;
          }
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
