import { Component, EventEmitter, Injector, Input, Output, OnDestroy, OnInit } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LogClass } from "../../../../../../shared/utils/logger";
import { LoggerHolderMixin } from "../../../../../../shared/mixins/Logger.mixin";
import { Subject, takeUntil } from "rxjs";
import { AddPartService } from "../service/Add-Part.service";
import { PartCodeService } from "../service/Estimation-DataShare.service";
import { MaxQtyData, PartNumberUOMData, PartTypeData } from "../../models/damage-reporting.interface";
import { CommonModule, NgFor } from "@angular/common";
import { catchError, finalize } from 'rxjs/operators';
import { SearchableDropdownComponent } from "../../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { ReactiveFormsModule } from "@angular/forms";
import { Part } from "../../models/damage-reporting.interface";

@LogClass()
@Component({
  selector: "app-add-part",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SearchableDropdownComponent,
    ReactiveFormsModule
  ],
  templateUrl: "./add-part.component.html",
  styleUrl: "./add-part.component.css",
})
export class AddPartComponent
  extends LoggerHolderMixin(
    class {
      constructor(public injector: Injector) { }
    }
  )
  implements OnInit, OnDestroy {
  @Input() partIndex!: number;
  @Output() partData = new EventEmitter<any>();
  private destroy$ = new Subject<void>();
  PartCodeList: PartTypeData[] = [];
  receivedData: any;
  MaxQty: MaxQtyData[] = [];
  PartNumberUOMList: PartNumberUOMData[] = [];
  maxQty: number = 0;
  isMaxQtyDisabled: boolean = true;
  isLoading: boolean = false;
  errorMessage: string = '';
  partForm: FormGroup;
  partDtlNo: string = '';
  parts: Part[] = [];


  constructor(
    public inject: Injector,
    private addPartService: AddPartService,
    private partCodeSharedService: PartCodeService,
    private fb: FormBuilder
  ) {
    super(inject);
  }

  ngOnInit(): void {
    this.getSharedData();
    this.getPartCode();
    this.getPartUOM();
    this.initForm();
    // this.setupFormSubscription();
  }

  // new code ////
  // private setupFormSubscription() {

  //   this.partForm.valueChanges
  //     .pipe(takeUntil(this.destroy$))
  //     .subscribe(formValue => {
  //       if (this.partForm.valid) {
  //         const partData = {
  //           partId: formValue.partId,
  //           partNo: formValue.partNo,
  //           PQt1: formValue.Qty,
  //           Part1UOMID: formValue.PartUOMID,
  //           comments: formValue.comments,
  //           partIndex: this.partIndex
  //         };

  //         console.log('Emitting part data:', partData);
  //         this.partData.emit(partData);
  //       }
  //     });
  // }

  private initForm() {

    this.partForm = this.fb.group({

      partNo: ['', Validators.required],

      Qty: [0, [Validators.required, Validators.min(0)]],

      MaxQty: [0, [Validators.required, Validators.min(0)]],

      PartUOMID: [0, Validators.required],

      comments: ['']

    });



    // Subscribe to PartNo changes

    this.partForm.get('PartNo')?.valueChanges

      .pipe(takeUntil(this.destroy$))

      .subscribe(value => {

        console.log('PartNo changed:', value);

        if (value) {

          const selectedPart = this.PartCodeList.find(part => part.partNo === value);

          if (selectedPart) {

            this.GetMaxQty(selectedPart);

          }

        }

      });
  }


  // new code ////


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
    let RepairModeCodedesc: string = this.receivedData?.RepairModeCodedesc;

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
    this.partDtlNo = selectedItem?.partNo;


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

  allDataGet() {

    this.addPartComponent();
    
   this.partForm.patchValue({
    partNo: this.partDtlNo,
    partId: this.partForm.get('partId')?.value,
    Qty: this.partForm.get('Qty')?.value,
    PartUOMID: this.partForm.get('PartUOMID')?.value,
    comments: this.partForm.get('comments')?.value,
   });

   this.partData.emit(this.partForm.value);
  }

  addPartComponent() {
    const newIndex = this.parts.length;
    this.parts.push({
      PartUOMID: '',
      Qty: 0,
      partNo: 0,
      partNo1: 0,
      partNo2: 0,
      partNo3: 0,
      partNo4: 0,
      partNo5: 0,
      MaxQty: 0
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

