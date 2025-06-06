import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { MastersService } from "../../../../../services/masters.service";
import { ActivatedRoute, Router } from "@angular/router";
import {
  ModeCodeDto,
  RepairMaterialDto,
  RepairSetDto,
} from "../../../../../models/mode-code-set/modeCodeRepairMaterial.interface";
import { SharedDataService } from "../../../../../../../shared/service/shared-data.service";
import { DataSharingService } from "../../services/modecode.service";

@Component({
  selector: "app-mode-code-item",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./mode-code-item.component.html",
  styleUrl: "./mode-code-item.component.css",
})
export class ModeCodeItemComponent implements OnInit {
  // modeCodeForm!: FormGroup;
  form: FormGroup;
  repairSetId: any;
  @Input() parentId!: string | number;
  masterService = inject(MastersService);
  route = inject(ActivatedRoute);
  repairMaterialData: any;
  @Input() codeFromParent: string = "";
  @Input() idFromParent: string = "";
  @Input() repairSetItemId: number;
  @Input() modeCodeData!: ModeCodeDto;
  @Input() modeCodeSetId: any;
  SharingService = inject(DataSharingService);
  @Output() cancelClicked = new EventEmitter<void>();
  sharedService = inject(SharedDataService);
  receivedCode: string = "";

  constructor(
    private fb: FormBuilder,
    private dataService: DataSharingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.repairSetId = params["id"];
    });
    this.getRepairMaterialDetail();

    this.form = this.fb.group({
      RepairModeCodeSetName: [""],
      RepairCode: ["", Validators.required],
      RepairDescription: ["", Validators.required],
      RepairMode: ["", Validators.required],
      IsActive: [true],
      "00": [""],
      IRM: [""],
      GP: [""],
      N01: [""],
      CL0: [""],
    });

    if (this.modeCodeData) {
      this.form.patchValue({
        RepairModeCodeSetName: this.modeCodeData.Name,
        RepairMode: this.modeCodeData.Mode,
        RepairCode: this.modeCodeData.Code,
        RepairDescription: this.modeCodeData.Description,
        IsActive: this.modeCodeData.IsActive,
      });
    }

    this.dataService.currentData$.subscribe((data) => {
      if (data) {
        debugger;
        this.receivedCode = data.Code;
      }
    });
  }

  getRepairMaterialDetail() {
    debugger;
    this.masterService
      .getRepairMaterialDetailID(this.repairSetItemId, this.repairSetId)
      .subscribe({
        next: (res) => {
          this.repairMaterialData = res;
          this.repairMaterialData.forEach((item: any) => {
            // Add control if not present
            if (this.form.contains(item.Code)) {
              this.form.patchValue({ [item.Code]: item.Amount });
            }
          });
        },
        error: (err) => console.error("Error:", err),
      });
  }

  onSubmit(): void {
    // if (this.form.invalid) {
    //   return;
    // }
    // this.isSubmitting = true;

    const RepairMaterialData: RepairMaterialDto[] = [];

    this.repairMaterialData.forEach((item: any) => {
      if (this.form.contains(item.Code)) {
        const updatedAmount = this.form.get(item.Code)?.value;

        RepairMaterialData.push({
          RepairMaterialId: item.ID, // use ID for linking
          Amount: updatedAmount, // take latest value from form
          GeoId: 4,
        });
      }
    });

    const repairSetDto: RepairSetDto = {
      RepairSetID: this.repairSetId,
      RepairSetItemID: Number(this.repairSetItemId),
      RepairCode: this.receivedCode,
      RepairName: this.form.value.RepairModeCodeSetName,
      RepairSetMode: this.form.value.RepairMode,
      RepairSetCode: this.form.value.RepairCode,
      RepairDescrption: this.form.value.RepairDescription,
      IsActive:
        this.form.value.IsActive === true ||
        this.form.value.IsActive === "true",
      RepairMaterials: RepairMaterialData,
      GeoId: 4,
    };
    debugger;

    this.masterService.addRepairMaterial(repairSetDto).subscribe({
      next: (res: any) => {
        debugger;
        this.getModeCodeList();
        this.sharedService.setSuccessMessage("Mode Code Added Successfully");
        this.onReset();
        // this.isSubmitting = false;
      },
      error: (err: any) => {
        // this.sharedService.setErrorMessage('Something went wrong');
        // this.isSubmitting = false;
      },
    });
  }

  onCancel(row: any): void {
    this.cancelClicked.emit();
    this.route.queryParams.subscribe((params) => {
      this.repairSetId = params["id"];
    });
    debugger;
    this.router.navigate(["masters/repair-material/mode-code-sets/view"], {
      queryParams: { id: this.repairSetId },
    });
  }

  onReset(): void {
    this.form.reset({
      IsActive: true,
    });
  }

  getModeCodeList() {
    this.masterService
      .getModeCodeList(this.modeCodeSetId)
      .subscribe((data: any[]) => {
        this.SharingService.updateGridData(data);
      });
  }
}
