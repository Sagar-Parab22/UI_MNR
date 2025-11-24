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
import {
  ConditionCode,
  EstimateType,
  QualityCode,
} from "../../external-container/add-container/add-container.types";
import { EstimateTransactionDto } from "../../../models/estimation-creation/estimation_creation.interface";
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  takeUntil,
  tap,
} from "rxjs/operators";
import { DamageReportingService } from "../../../tabs/damage-estimation/damage-reporting/service/damage-reporting.service";
import { of, Subject } from "rxjs";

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
  containerList: any[] = [];
  selectedQualityCode: string = "";
  depotContainerList: any[] = [];
  containerNoValue: string = "";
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
  ManufactureName: any;
  damageService = inject(DamageReportingService);
  private destroy$ = new Subject<void>();
  qualityCodeList: QualityCode[] = [];
  conditionCodeList: ConditionCode[] = [];
  manufacturerCode: number | undefined = 0;
  userCrtBy: string;
  containerDataLoadedFor: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private containerService: ContainerService
  ) {}

  ngOnInit(): void {
    const userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.userCrtBy = userDetails.ID;
    this.initForm();
    this.getEstimateType();
    this.getYearOfManufacture();
    this.getContainerList();
    this.getGrade();
    this.getManufactureName();
    this.getQualityCode();
    this.getConditionCode();

    this.route.queryParams.subscribe((params) => {
      this.containerId = params["id"];
    });

    this.editForm
      .get("ContainerNo")
      ?.valueChanges.pipe(
        tap((currentValue: string) => {
          if (currentValue !== this.containerDataLoadedFor) {
            this.resetFetchedContainerData();
          }
        }),
        debounceTime(300),
        distinctUntilChanged(),
        switchMap((text: string) => {
          const query = text ? text.trim() : "";
          if (query.length < 2) {
            this.containerList = [];
            return of([]); // Return an empty observable to stop the flow
          }
          return this.containerService.searchContainers(query);
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (containers) => {
          this.containerList = containers || [];
        },
        error: () => {
          this.containerList = [];
        },
      });
  }

  getQualityCode(): void {
    this.containerService
      .getQualityCode()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any[]) => {
          const filteredNames = data.filter((item) =>
            this.qualityCode.includes(item.Name)
          );
          this.qualityCodeList = filteredNames;
        },
        error: (error) => {
          // this.logger?.error(error);
        },
      });
  }

  getConditionCode(): void {
    this.containerService
      .getConditionCode()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.conditionCodeList = data;
        },
        error: (error) => {
          // this.logger?.error(error);
        },
      });
  }

  onContainerSearch(query: string): void {
    this.containerNoValue = query.trim();

    // Show suggestions only if input length >= 2
    if (this.containerNoValue.length < 2) {
      this.containerList = [];
      return;
    }

    this.containerService.searchContainers(this.containerNoValue).subscribe({
      next: (data) => (this.containerList = data),
      error: () => (this.containerList = []),
    });
  }

  getManufactureName(): void {
    this.damageService
      .getManufactureName()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          this.ManufactureName = data;
        },
        error: (error) => {
          // this.logger?.error(error);
        },
      });
  }

  initForm(): void {
    this.editForm = this.fb.group({
      ContainerNo: ["", Validators.required],
      OPSSizeType: [""],
      DepotSzTy: [""],
      PhysicalInFlw: [""],
      CSCPlateNo: [""],
      DamageId: ["", Validators.required],
      DamageCode: [""],
      QualityId: ["", Validators.required],
      QualityCode: [""],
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
      MFgCode: [""],
    });
  }

  loadContainerData(): void {
    this.containerService
      .getContainerById(this.containerId)
      .subscribe((data) => {
        this.editForm.patchValue(data);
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
    const selectedEstimateType = (event.target as HTMLSelectElement).value;

    const estimateCode = this.estimateTypeOptions.find(
      (option) => option.Id === Number(selectedEstimateType)
    )?.Code;
    this.estimateType = estimateCode;
    const MfgName = this.editForm.get("MFgCode");
    if (this.estimateType == "B" || this.estimateType == "U") {
      if (MfgName) {
        MfgName.setValidators(Validators.required);
        MfgName.updateValueAndValidity();
      }
    } else {
      if (MfgName) {
        const mfgNameControl = this.editForm.get("MFgCode");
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

  resetFetchedContainerData(): void {
    this.editForm.patchValue({
      OPSSizeType: null,
      DepotSzTy: null,
      PhysicalInFlw: null,
      CSCPlateNo: null,
      // Don't reset DamageId/QualityId as they are user-selected required fields
      // DamageId: null,
      // QualityId: null,
      ManfMonthYr: null,
      ContPayLoad: null,
      ContTareWt: null,
      ACEPNo: null,
      TranspName: null,
      TruckNo: null,
      DriverName: null,
      DriverLSCNo: null,
      OperatorCodeName: null,
      // EstimateType is a user-selected required field, so we might not reset it
      // EstimateType: null,
    });
    // Clear the tracking flag
    this.containerDataLoadedFor = null;
  }

  fillContainerNo(container: any): void {
    if (!container?.ContainerNo) return;

    this.containerList = []; // Hide suggestions

    this.containerNoValue = ""; // also clear whatever flag your *ngIf checks

    // Patch the input WITHOUT triggering valueChanges / (input) handlers
    this.editForm
      .get("ContainerNo")
      ?.setValue(container.ContainerNo, { emitEvent: false });

    // Call reset before fetching to ensure a clean slate if something goes wrong
    this.resetFetchedContainerData();

    this.containerService
      .getContainerDetailsByNumber(container.ContainerNo)
      .subscribe({
        next: (data: any[]) => {
          const containerData = data?.[0];
          if (!containerData) return;

          this.editForm.patchValue({
            ContainerNo: containerData.ContainerNo, // Re-patch the value in case of format differences
            OPSSizeType: containerData.ISOSizeType,
            DepotSzTy: containerData.DepotSzTy,
            PhysicalInFlw: this.formatToDateTimeLocal(
              containerData.PhysicalInFlw
            ),
            CSCPlateNo: containerData.CSCPlateNo,
            // QualityId: containerData.QualityId?.toString(),
            // DamageId: containerData.DamageId?.toString(),
            ManfMonthYr: containerData.ManfMonthYr,
            ContPayLoad: containerData.ContPayLoad,
            ContTareWt: containerData.ContTareWt,
            ACEPNo: containerData.ACEPNo,
            TranspName: containerData.TranspName,
            TruckNo: containerData.TruckNo,
            DriverName: containerData.DriverName,
            DriverLSCNo: containerData.DriverLSCNo,
            OperatorCodeName: containerData.OperatorCodeName,
            // Note: EstimateType is likely meant to be selected by the user for the new estimate,
            // but if it's derived from container data, it should be patched.
            // Based on the code, it seems user-selected, but I'll patch it if present.
            EstimateType: containerData.EstimateType,
          });

          // Set the flag to track which container's data is currently loaded
          this.containerDataLoadedFor = containerData.ContainerNo;

          // Trigger manufacturer change to apply required validation for EstimateType B or U
          if (containerData.EstimateType) {
            this.onEstimateTypeChange({
              target: { value: containerData.EstimateType },
            } as any);
          }
        },
        error: (err) => {
          console.error("Failed to load container details:", err);
          this.resetFetchedContainerData(); // Reset on error
        },
      });
  }

  onSubmit(): void {
    if (this.editForm.valid) {
      const formValue = this.editForm.value;

      const dto: EstimateTransactionDto = {
        ContainerNo: formValue.ContainerNo,
        OPSSizeType: formValue.OPSSizeType,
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
        MFgCode: String(this.manufacturerCode),
        GeoId: 4,
        CrtBy: this.userCrtBy.toString(),
        IsStandAlone: "false",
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

  onManufacturerChange(event: Event): void {
    const selectedManufacturer = (event.target as HTMLSelectElement).value;
    const manufacturer = this.ManufactureName.find(
      (option: any) => option.Id === Number(selectedManufacturer)
    );
    this.manufacturerCode = manufacturer.Code;
    if (manufacturer) {
      this.editForm.patchValue({
        MfgName: manufacturer.Code,
      });
    }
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
