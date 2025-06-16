import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-repair-summary",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./repair-summary.component.html",
  styleUrl: "./repair-summary.component.css",
})
export class RepairSummaryComponent {
  repairSummaryForm: FormGroup;

  shopList = [
    { value: "SHOP1", name: "Shop 1" },
    { value: "SHOP2", name: "Shop 2" },
  ];

  containerOperators = [
    { value: "OP1", name: "Operator 1" },
    { value: "OP2", name: "Operator 2" },
  ];

  estimateTypeList = [
    { value: "EST1", name: "Estimate Type 1" },
    { value: "EST2", name: "Estimate Type 2" },
  ];

  isoSizeTypeList = [
    { value: "20", name: "20 FT" },
    { value: "40", name: "40 FT" },
  ];
}
