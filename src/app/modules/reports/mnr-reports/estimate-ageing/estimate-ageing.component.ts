import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-estimate-ageing",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./estimate-ageing.component.html",
  styleUrl: "./estimate-ageing.component.css",
})
export class EstimateAgeingComponent {
  estimateAgeingForm: FormGroup;

  shopList = [
    { name: "Shop A", value: "SHOP_A" },
    { name: "Shop B", value: "SHOP_B" },
  ];
  containerOperators = [
    { name: "Operator X", value: "OP_X" },
    { name: "Operator Y", value: "OP_Y" },
  ];
  modeList = [
    { name: "Road", value: "ROAD" },
    { name: "Rail", value: "RAIL" },
  ];
}
