import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { CommonModule } from "@angular/common";
import { LoaderComponent } from "../../../../../shared/components/loader/loader.component";

@Component({
  selector: "app-edit-container",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LoaderComponent],
  templateUrl: "./edit-container.component.html",
  styleUrl: "./edit-container.component.css",
})
export class EditContainerComponent implements OnInit {
  editForm!: FormGroup;
  containerId!: any;
  isSubmitting: boolean = false;
  conditionCodeList: any[] = [];
  qualityCodeList: any[] = [];
  yearOfManufactureList: any[] = [];
  loading: boolean = false;

  private filterNames: string[] = ["Estimated", "Damage"];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private containerService: ContainerService
  ) {}

  ngOnInit(): void {
    debugger;
    this.initForm();
    this.getConditionCode();
    this.getQualityCode();
    this.getYearOfManufacture();

    this.route.queryParams.subscribe((params) => {
      debugger;
      this.containerId = params["id"];
      this.loading = true;
      if (this.containerId) {
        this.containerService.getContainerById(this.containerId).subscribe(
          (data: any) => {
            this.containerId = data[0];
            this.editForm.patchValue(data[0]);
            this.loading = false;
            console.log(this.containerId);
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      }
    });
    this.loadContainerData();
  }

  initForm(): void {
    this.editForm = this.fb.group({
      ContainerNo: ["", Validators.required],
      ISOSizeType: [""],
      DepotSzTy: [""],
      PhysicalInFlw: [""],
      CSCPlateNo: [""],
      DamageId: [""],
      QualityId: [null],
      ManfMonthYr: [null],
      ContPayLoad: [""],
      ContTareWt: [""],
      ACEPNo: [""],
      TranspName: [""],
      TruckNo: [""],
      DriverName: [""],
      DriverLSCNo: [""],
      OperatorCodeName: [""],
      EstimateType: [""],
    });
  }

  loadContainerData(): void {
    this.containerService
      .getContainerById(this.containerId)
      .subscribe((data) => {
        this.editForm.patchValue(data);
        // this.editForm.patchValue({
        //   ContainerNo: data.ContainerNo,
        //   ISOSizeType: data.ISOSizeType,
        //   DepotSzTy: data.DepotSzTy,
        //   PhysicalInFlw: data.PhysicalInFlw,
        //   OperatorId: data.OperatorId,
        //   CSCPlateNo: data.CSCPlateNo,
        //   QualityId: data.QualityId,
        //   ManfMonthYr: data.ManfMonthYr,
        //   ContTareWt: data.ContTareWt,
        //   ACEPNo: data.ACEPNo,
        //   OperatorCodeName: data.OperatorCodeName,
        //   DamageId: data.DamageId,
        //   DepotDamageId: data.DepotDamageId,
        //   EstimateType: data.EstimateType,
        //   TranspName: data.TranspName,
        //   TruckNo: data.TruckNo,
        //   DriverName: data.DriverName,
        //   DriverLSCNo: data.DriverLSCNo,
        // });
      });
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const formValue = this.editForm.value;
      const payload = {
        ContainerNo: formValue.containerNo,
        ISOSizeTypeId: formValue.isoSizeTypeId,
        IsLiveReefer: formValue.isLiveReefer,
        ISOSizeType: formValue.isoSizeType,
        DepotSzTy: formValue.depotSzTy,
        PhysicalInFlw: formValue.physicalInFlw,
        OperatorId: formValue.operatorId,
        CSCPlateNo: formValue.cscPlateNo,
        QualityId: formValue.qualityId,
        ManfMonthYr: formValue.manfMonthYr,
        ContTareWt: formValue.contTareWt,
        ACEPNo: formValue.acepNo,
        ContPayLoad: formValue.contPayLoad,
        DamageId: formValue.damageId,
        EIRNo: formValue.eirNo,
        OperatorCodeName: formValue.operatorCodeName,
        DepotDamageId: formValue.depotDamageId,
        RequestId: formValue.requestId,
        EstimateType: formValue.estimateType,
      };

      // this.containerService
      //   .updateContainer(this.containerId, payload)
      //   .subscribe(() => {
      //     alert("Container updated successfully!");
      //     this.router.navigate(["/containers"]); // Redirect after update
      //   });
    }
  }

  getConditionCode(): void {
    this.containerService.getConditionCode().subscribe({
      next: (data) => {
        this.conditionCodeList = data;
      },
      error: (error) => {
        console.error("Error fetching condition codes:", error);
      },
    });
  }

  getQualityCode(): void {
    this.containerService.getQualityCode().subscribe({
      next: (data: any[]) => {
        const filteredNames = data.filter((item) =>
          this.filterNames.includes(item.Name)
        );
        this.qualityCodeList = filteredNames;
      },
      error: (error) => {
        console.error("Error fetching quality codes:", error);
      },
    });
  }

  getYearOfManufacture(): void {
    this.containerService.getManufacturerYears().subscribe({
      next: (data) => {
        this.yearOfManufactureList = data;
      },
      error: (error) => {
        console.error("Error fetching year of manufacture:", error);
      },
    });
  }

  reset(): void {
    this.editForm.reset();
  }

  goBack(event: Event): void {
    event.preventDefault();
    this.router.navigate(["/container/depot"]);
  }
}
