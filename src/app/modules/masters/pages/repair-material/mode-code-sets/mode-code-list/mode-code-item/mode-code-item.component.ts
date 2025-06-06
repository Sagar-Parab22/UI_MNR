import { CommonModule } from "@angular/common";
import { Component, inject, Input, OnInit } from "@angular/core";
import {
  FormGroup,
  FormBuilder,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { MastersService } from "../../../../../services/masters.service";
import { ActivatedRoute } from "@angular/router";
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

  sharedService = inject(SharedDataService);
  receivedCode: string = "";

  constructor(
    private fb: FormBuilder,
    private dataService: DataSharingService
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
          // res.forEach((item: any) => {
          //   if (this.form.contains(item.Code)) {
          //     this.form.patchValue({ [item.Code]: item.Amount });
          //   }
          // });
        },
        error: (err) => console.error("Error:", err),
      });
  }

  onSubmit(): void {
    debugger;
    // if (this.form.invalid) {
    //   return;
    // }
    // this.isSubmitting = true;

    const RepairMaterialData: RepairMaterialDto[] = [];

    this.repairMaterialData.forEach((item: any) => {
      const amount = item.Amount;
      const repairMaterialId = item.ID;
      if (this.form.contains(item.Code)) {
        RepairMaterialData.push({
          RepairMaterialId: repairMaterialId,
          Amount: amount,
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
      IsActive: this.form.value.IsActive,
      RepairMaterials: RepairMaterialData,
      GeoId: 4,
    };
    debugger;

    this.masterService.addRepairMaterial(repairSetDto).subscribe({
      next: (res: any) => {
        debugger;
        this.sharedService.setSuccessMessage("Mode Code Added Successfully");
        // this.onReset();
        // this.isSubmitting = false;
      },
      error: (err: any) => {
        // this.sharedService.setErrorMessage('Something went wrong');
        // this.isSubmitting = false;
      },
    });
  }
  onCancel(): void {
    this.form.reset();
  }
}
