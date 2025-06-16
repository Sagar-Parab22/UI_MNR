import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";

@Component({
  selector: "app-spare-part-usage",
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: "./spare-part-usage.component.html",
  styleUrl: "./spare-part-usage.component.css",
})
export class SparePartUsageComponent {
  sparePartForm: FormGroup;
  private readonly fb = inject(FormBuilder);

  ngOnInit() {
    this.sparePartForm = this.fb.group({
      requestNumber: [""],
      reportName: [""],
      parentBusinessPartyCode: [""],
      fromDate: [""],
      toDate: [""],
      shop: ["ALL"],
      containerOperator: ["ALL"],
      mode: ["ALL"],
    });
  }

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
