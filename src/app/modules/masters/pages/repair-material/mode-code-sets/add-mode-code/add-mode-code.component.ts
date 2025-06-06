import { CommonModule } from "@angular/common";
import { Component, inject, Input, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { MastersService } from "../../../../services/masters.service";
import {
  RepairMaterialDto,
  RepairSetDto,
} from "../../../../models/mode-code-set/modeCodeRepairMaterial.interface";
import { DataSharingService } from "../services/modecode.service";

@Component({
  selector: "app-add-mode-code",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: "./add-mode-code.component.html",
  styleUrl: "./add-mode-code.component.css",
})
export class AddModeCodeComponent implements OnInit {
  showForm: boolean = true;
  form: FormGroup;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  SharingService = inject(DataSharingService);
  fb = inject(FormBuilder);
  repairSetId: any;
  route = inject(ActivatedRoute);
  isSubmitting: boolean = false;
  repairMaterialData: any;
  @Input() codeFromParent: string = "";
  @Input() modeCodeSetId: any;
  constructor() {}

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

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
  }

  getRepairMaterialDetail() {
    this.masterService.getRepairMaterialDetail().subscribe({
      next: (res) => {
        console.log("Data:", res);
        this.repairMaterialData = res;
        res.forEach((item: any) => {
          if (this.form.contains(item.Code)) {
            this.form.patchValue({ [item.Code]: item.Amount });
          }
        });
      },
      error: (err) => console.error("Error:", err),
    });
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    this.isSubmitting = true;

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
      RepairSetItemID: 0,
      RepairCode: this.codeFromParent,
      RepairName: this.form.value.RepairModeCodeSetName,
      RepairSetMode: this.form.value.RepairMode,
      RepairSetCode: this.form.value.RepairCode,
      RepairDescrption: this.form.value.RepairDescription,
      IsActive: this.form.value.IsActive,
      RepairMaterials: RepairMaterialData,
      GeoId: 4,
    };

    this.masterService.addRepairMaterial(repairSetDto).subscribe({
      next: (res: any) => {
        this.getModeCodeList();
        this.sharedService.setSuccessMessage("Mode Code Added Successfully"); // ✅ show success
        this.onReset();
        this.isSubmitting = false;
      },
      error: (err: any) => {
        console.error("Error saving repair material:", err);
        this.sharedService.setSuccessMessage(
          "Something went wrong. Please try again."
        ); // ✅ show error
        this.isSubmitting = false;
      },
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
