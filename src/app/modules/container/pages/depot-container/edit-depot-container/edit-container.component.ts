import { Component, inject, OnInit } from "@angular/core";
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
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { EstimateType } from "../../external-container/add-container/add-container.types";
import { EstimateTransactionDto } from "../../../models/estimation-creation/estimation_creation.interface";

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
  // conditionCodeList: any[] = [];
  // qualityCodeList: any[] = [];
  selectedQualityCode: string = "";
  depotContainerList: any[] = [];
  yearOfManufactureList: any[] = [];
  grade: any[] = [];
  container: any;
  qualityCode: string[] = ["Damage", "Estimated"];
  damageCode: string[] = ["TOK", "DMG"];
  selectedView: string = "";
  form: FormGroup;
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  selectedOption: any;
  estimateTypeOptions: EstimateType[] = [];
  estimateType: string | undefined = "";

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private containerService: ContainerService
  ) {}

  ngOnInit(): void {
    this.initForm();
    // this.getConditionCode();
    // this.getQualityCode();
    this.getEstimateType();
    this.getYearOfManufacture();
    this.getContainerList();
    this.getGrade();

    this.route.queryParams.subscribe((params) => {
      this.containerId = params["id"];

      // this.getQualityCode().then(() => {
      //   if (this.containerId) {
      //     this.containerService.getContainerById(this.containerId).subscribe(
      //       (data: any) => {
      //         this.container = data[0];
      //         this.editForm.patchValue(this.container);

      //         const matched = this.qualityCodeList.find(
      //           (q) => q.Name === this.container.QualityCode
      //         );
      //         if (matched) {
      //           this.editForm.get("QualityId")?.setValue(matched.ID);
      //         }

      //         this.getContainerList();
      //       },
      //       (error) => {
      //         console.error("Error fetching container:", error);
      //       }
      //     );
      //   }
      // });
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
      DamageCode: ["", Validators.required],
      QualityId: [""],
      QualityCode: ["", Validators.required],
      ManfMonthYr: [null],
      ContPayLoad: [""],
      ContTareWt: [""],
      ACEPNo: [""],
      TranspName: [""],
      TruckNo: [""],
      DriverName: [""],
      DriverLSCNo: [""],
      OperatorCodeName: [""],
      EstimateType: ["", Validators.required],
      CrtBy: [""],
      IsStandAlone: [""],
      Grade: [""],
    });
  }

  // onContainerSelect(containerNo: string): void {
  //   this.containerService
  //     .getContainerDetailsByNumber(containerNo)
  //     .subscribe((containerData) => {
  //       const selectedQualityId = containerData.QualityId;

  //       this.form.patchValue({
  //         QualityCode: selectedQualityId,
  //       });
  //     });
  // }

  // loadQualityCodeList(): void {
  //   this.containerService.getQualityCode().subscribe((data) => {
  //     this.qualityCodeList = data;
  //   });
  // }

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

  getEstimateType(): void {
    this.containerService
      .getEstimateType()
      .pipe()
      .subscribe({
        next: (data) => {
          this.estimateTypeOptions = data;
        },
        error: (error) => {
          // this.logger?.error(error);
        },
      });
  }

  onEstimateTypeChange(event: Event): void {
    debugger;
    const selectedEstimateType = (event.target as HTMLSelectElement).value;

    const estimateCode = this.estimateTypeOptions.find(
      (option) => option.Id === Number(selectedEstimateType)
    )?.Code;
    this.estimateType = estimateCode;
    const MfgName = this.editForm.get("MfgName");
    debugger;
    if (this.estimateType == "B" || this.estimateType == "U") {
      if (MfgName) {
        MfgName.setValidators(Validators.required);
        MfgName.updateValueAndValidity();
      }
    } else {
      if (MfgName) {
        const mfgNameControl = this.editForm.get("MfgName");
        if (mfgNameControl) {
          mfgNameControl.setValue("");
        }
        MfgName.clearValidators();
        MfgName.updateValueAndValidity();
      }
    }
    // this.sharedService.setErrorMessage("Invalid Estimate Type selected.");
    //  this.EstimateType = this.estimateTypeOptions.filter(a=>a.Id== Number(selectedEstimateType))[0].Code;
  }
  private formatToDateTimeLocal(dateString: string): string | null {
    if (!dateString) return null;

    const parsedDate = new Date(dateString);

    if (isNaN(parsedDate.getTime())) {
      // fallback for non-standard formats like "29 Sep 2023 10:10"
      const [day, mon, yearAndTime] = dateString.split(" ");
      const monthMap: { [key: string]: string } = {
        Jan: "01",
        Feb: "02",
        Mar: "03",
        Apr: "04",
        May: "05",
        Jun: "06",
        Jul: "07",
        Aug: "08",
        Sep: "09",
        Oct: "10",
        Nov: "11",
        Dec: "12",
      };
      const [year, time] = yearAndTime.split(" ");
      const isoString = `${year}-${monthMap[mon]}-${day.padStart(
        2,
        "0"
      )}T${time}`;
      return isoString;
    }

    // Standard ISO formatting
    return parsedDate.toISOString().slice(0, 16); // yyyy-MM-ddTHH:mm
  }

  fillContainerNo(selectedItem: any): void {
    debugger;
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
              PhysicalInFlw: this.formatToDateTimeLocal(
                containerData.PhysicalInFlw
              ),
              CSCPlateNo: containerData.CSCPlateNo,
              QualityId: containerData.QualityId.toString(),
              QualityCode: containerData.QualityCode,
              DamageId: containerData.DamageId.toString(),
              DamageCode: containerData.DamageCode,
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
            this.editForm;
            // .get("QualityCode")
            // ?.setValue(containerData.QualityCode.toString());
          }
        },
        error: (err) => {
          console.error("Failed to load container details:", err);
        },
      });
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const formValue = this.editForm.value;

      const dto: EstimateTransactionDto = {
        ContainerNo: formValue.ContainerNo,
        ISOSizeType: formValue.ISOSizeType,
        DepotSzTy: formValue.DepotSzTy,
        PhysicalInFlw: this.formatToDateTimeLocal(formValue.PhysicalInFlw),
        OperatorCodeName: formValue.OperatorCodeName,
        CSCPlateNo: formValue.CSCPlateNo,
        QualityId: formValue.QualityId,
        ManfMonthYr: formValue.ManfMonthYr,
        ContTareWt: formValue.ContTareWt,
        ACEPNo: formValue.ACEPNo,
        ContPayLoad: formValue.ContPayLoad,
        DamageId: formValue.DamageId,
        EstimateType: String(this.estimateType),
        TranspName: formValue.TranspName,
        TruckNo: formValue.TruckNo,
        DriverName: formValue.DriverName,
        DriverLSCNo: formValue.DriverLSCNo,
        GeoId: 4,
        CrtBy: "4",
        IsStandAlone: 0,
        // Add any other required fields from form
      };

      this.containerService.addDepotContainer(dto).subscribe({
        next: (response: any) => {
          const message = response.description || "Update completed.";
          const type = response.type === "ERROR" ? "error" : "success";
          this.sharedService2.setStatusMessage(message, type);
          this.router.navigate(["/container/depot"]);
        },
        error: (error) => {
          const message = error?.error?.description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
          this.router.navigate(["/container/depot"]);
        },
      });
    }
  }

  // getConditionCode(): void {
  //   this.containerService.getConditionCode().subscribe({
  //     next: (data) => {
  //       this.conditionCodeList = data;
  //     },
  //     error: (error) => {
  //       console.error("Error fetching condition codes:", error);
  //     },
  //   });
  // }

  // getQualityCode(): Promise<void> {
  //   return new Promise((resolve, reject) => {
  //     this.containerService.getQualityCode().subscribe({
  //       next: (data: any[]) => {
  //         this.qualityCodeList = data.filter((item) =>
  //           this.filterNames.includes(item.Name)
  //         );
  //         resolve();
  //       },
  //       error: (error) => {
  //         console.error("Error fetching quality codes:", error);
  //         reject(error);
  //       },
  //     });
  //   });
  // }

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

  getGrade(): void {
    this.containerService.getGrade().subscribe({
      next: (data) => {
        this.grade = data;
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
