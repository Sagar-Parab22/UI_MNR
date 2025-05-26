import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { CodeCostComponent } from "./code-cost/code-cost.component";
import { ModeCodeSetsComponent } from "./mode-code-sets/mode-code-sets.component";
import { StaffComponent } from "./staff/staff.component";
import { OperatorMappingComponent } from "./operator-mapping/operator-mapping.component";

@Component({
  selector: "app-repair-material",
  standalone: true,
  imports: [
    CommonModule,
    CodeCostComponent,
    ModeCodeSetsComponent,
    StaffComponent,
    OperatorMappingComponent,
  ],
  templateUrl: "./repair-material.component.html",
  styleUrl: "./repair-material.component.css",
})
export class RepairMaterialComponent {
  tabs = [
    { label: "Repair Material Codes & Costs" },
    { label: "Repair Mode + Code Sets" },
    // { label: 'Operator Mapping' },
    { label: "Repair staff" },
  ];

  activeTab = 0;
}
