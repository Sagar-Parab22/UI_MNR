import { Component, OnInit } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { CommonModule } from "@angular/common";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";

@Component({
  selector: "app-edit-container",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SearchableDropdownComponent],
  templateUrl: "./edit-container.component.html",
  styleUrl: "./edit-container.component.css",
})
export class EditContainerComponent implements OnInit {
  editForm!: FormGroup;
  containerId!: any;
  isSubmitting: boolean = false;
  conditionCodeList: any[] = [];
  qualityCodeList: any[] = [];
  depotContainerList: any[] = [];
  yearOfManufactureList: any[] = [];
  container: any;
  private filterNames: string[] = ["Estimated", "Damage"];
  selectedView: string = "";
  form: FormGroup;
  selectedOption: any;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private containerService: ContainerService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getConditionCode();
    this.getQualityCode();
    this.getYearOfManufacture();
    this.getContainerList();

    this.route.queryParams.subscribe((params) => {
      this.containerId = params["id"];

      // Step 1: Get quality codes first
      this.getQualityCode().then(() => {
        // Step 2: Then load container details and patch matched QualityId
        if (this.containerId) {
          this.containerService.getContainerById(this.containerId).subscribe(
            (data: any) => {
              this.container = data[0];
              this.editForm.patchValue(this.container);

              // Match QualityCode (string) to get QualityId (number)
              const matched = this.qualityCodeList.find(
                (q) => q.Name === this.container.QualityCode
              );

              if (matched) {
                this.editForm.get("QualityId")?.setValue(matched.ID);
              }

              this.getContainerList(); // optional
            },
            (error) => {
              console.error("Error fetching container:", error);
            }
          );
        }
      });
    });
  }

  initForm(): void {
    this.editForm = this.fb.group({
      ContainerNo: ["", Validators.required],
      ISOSizeType: [""],
      DepotSzTy: [""],
      PhysicalInFlw: [""],
      CSCPlateNo: [""],
      DamageId: [""],
      DamageCode: [""],
      QualityCode: [""],
      QualityId: [""],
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

  fillContainerNo(selectedItem: any): void {
    if (!selectedItem || !selectedItem.ContainerNo) {
      return;
    }

    this.containerService
      .getContainerDetailsByNumber(selectedItem.ContainerNo)
      .subscribe({
        next: (data: any[]) => {
          if (data && data.length > 0) {
            const containerData = data[0];

            this.editForm.patchValue({
              ContainerNo: containerData.ContainerNo,
              ISOSizeType: containerData.ISOSizeType,
              DepotSzTy: containerData.DepotSzTy,
              PhysicalInFlw: containerData.PhysicalInFlw,
              CSCPlateNo: containerData.CSCPlateNo,
              QualityId: containerData.QualityId.toString(),
              DamageId: containerData.DamageId,
              ManfMonthYr: containerData.ManfMonthYr,
              ContPayLoad: containerData.ContPayLoad,
              ContTareWt: containerData.ContTareWt,
              ACEPNo: containerData.ACEPNo,
              TranspName: containerData.TranspName,
              TruckNo: containerData.TruckNo,
              DriverName: containerData.DriverName,
              DriverLSCNo: containerData.DriverLSCNo,
              OperatorCodeName: containerData.OperatorCodeName,
              EstimateType: containerData.EstimateType,
            });

            // Optional: Set dropdown display label manually if needed
            this.selectedOption = this.qualityCodeList.find(
              (option) => option.ID === containerData.QualityId
            );
          }
        },
        error: (err) => {
          console.error("Failed to load container details:", err);
        },
      });
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      debugger;
      const formValue = this.editForm.value;
      const payload = {
        ContainerNo: formValue.ContainerNo,
        ISOSizeType: formValue.ISOSizeType,
        DepotSzTy: formValue.DepotSzTy,
        PhysicalInFlw: formValue.PhysicalInFlw,
        OperatorCodeName: formValue.OperatorCodeName,
        CSCPlateNo: formValue.CSCPlateNo,
        QualityId: formValue.QualityId,
        ManfMonthYr: formValue.ManfMonthYr,
        ContTareWt: formValue.ContTareWt,
        ACEPNo: formValue.ACEPNo,
        ContPayLoad: formValue.ContPayLoad,
        DamageId: formValue.DamageId,
        EstimateType: formValue.EstimateType,
        TranspName: formValue.TranspName,
        TruckNo: formValue.TruckNo,
        DriverName: formValue.DriverName,
        DriverLSCNo: formValue.DriverLSCNo,
        GeoId: 4,
        // Add any other required fields from form
      };

      this.containerService.addDepotContainer(payload).subscribe(() => {
        alert("Container updated successfully!");
        this.router.navigate(["/containers"]);
      });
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

  getQualityCode(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.containerService.getQualityCode().subscribe({
        next: (data: any[]) => {
          this.qualityCodeList = data.filter((item) =>
            this.filterNames.includes(item.Name)
          );
          resolve();
        },
        error: (error) => {
          console.error("Error fetching quality codes:", error);
          reject(error);
        },
      });
    });
  }

  getContainerList(): void {
    this.containerService.getDepotContainer().subscribe({
      next: (data: any[]) => {
        this.depotContainerList = data;

        if (this.container?.ContainerNo) {
          const selected = data.find(
            (item) => item.ContainerNo === this.container.ContainerNo
          );
          if (selected) {
            this.editForm.get("ContainerNo")?.setValue(selected.ContainerNo);
          }
        }
      },
      error: (error) => {
        console.error("Error fetching container list:", error);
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
