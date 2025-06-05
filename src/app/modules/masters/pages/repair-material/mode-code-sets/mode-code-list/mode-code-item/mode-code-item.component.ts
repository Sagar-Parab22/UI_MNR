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

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.repairSetId = params["id"];
    });
    this.getRepairMaterialDetail();

    this.form = this.fb.group({
      RepairDescrption: ["", Validators.required],
      IsActive: true,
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
        res.forEach((item: any) => {
          if (this.form.contains(item.Code)) {
            this.form.patchValue({ [item.Code]: item.Amount });
          }
        });
      },
      error: (err) => console.error("Error:", err),
    });
  }

  onSubmit(): void {
    if (this.form.valid) {
      console.log("Form submitted", this.form.value);
    }
  }

  onCancel(): void {
    this.form.reset();
  }
}
