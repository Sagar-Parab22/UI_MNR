import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule, Routes } from "@angular/router";
import { MasterComponent } from "./master.component";
import { MenuCodeComponent } from "./pages/menu-code/menu-code.component";
import { RepairMaterialComponent } from "./pages/repair-material/repair-material.component";
import { ContractComponent } from "./pages/contract/contract.component";
import { EdiConfigComponent } from "./pages/edi-config/edi-config.component";
import { GasToolsComponent } from "./pages/gas-tools/gas-tools.component";
import { CodeCostViewComponent } from "./pages/repair-material/code-cost/code-cost-view/code-cost-view.component";
import { ModeCodeSetsViewComponent } from "./pages/repair-material/mode-code-sets/mode-code-sets-view/mode-code-sets-view.component";
import { StaffViewComponent } from "./pages/repair-material/staff/staff-view/staff-view.component";
import { AddLocationComponent } from "./pages/menu-code/location-code/add-location/add-location.component";
import { ListLocationComponent } from "./pages/menu-code/location-code/list-location/list-location.component";
import { AddComponentComponent } from "./pages/menu-code/component-code/add-component/add-component.component";
import { ListComponentComponent } from "./pages/menu-code/component-code/list-component/list-component.component";
import { ViewLocationComponent } from "./pages/menu-code/location-code/view-location/view-location.component";
import { ViewComponentComponent } from "./pages/menu-code/component-code/view-component/view-component.component";
import { AddGastoolComponent } from "./pages/gas-tools/add-gastool/add-gastool.component";
import { ListGastoolComponent } from "./pages/gas-tools/list-gastool/list-gastool.component";
import { ViewContainerListComponent } from "../container/pages/external-container/view-container-list/view-container-list.component";
import { ViewGastoolComponent } from "./pages/gas-tools/view-gastool/view-gastool.component";
import { EditEdiComponent } from "./pages/edi-config/edit-edi/edit-edi.component";
import { ListEdiComponent } from "./pages/edi-config/list-edi/list-edi.component";
import { ViewEdiComponent } from "./pages/edi-config/view-edi/view-edi.component";
import { AddCountryComponent } from "./pages/menu-code/country-code/add-country/add-country.component";
import { ListCountryComponent } from "./pages/menu-code/country-code/list-country/list-country.component";
import { ListContractComponent } from "./pages/contract/list-contract/list-contract.component";
import { PartsContractComponent } from "./pages/contract/parts-contract/parts-contract.component";
import { RepairContractComponent } from "./pages/contract/repair-contract/repair-contract.component";
import { HoursContractComponent } from "./pages/contract/hours-contract/hours-contract.component";
import { ComponentCodeComponent } from "./pages/menu-code/component-code/component-code.component";
import { LocationCodeComponent } from "./pages/menu-code/location-code/location-code.component";
import { CodeCostComponent } from "./pages/repair-material/code-cost/code-cost.component";
import { StaffComponent } from "./pages/repair-material/staff/staff.component";
import { ModeCodeSetsComponent } from "./pages/repair-material/mode-code-sets/mode-code-sets.component";

const routes: Routes = [
  { path: "", redirectTo: "menu-code", pathMatch: "full" },
  { path: "menu-code", component: MenuCodeComponent },
  { path: "repair-material", component: RepairMaterialComponent },
  {
    path: "repair-material/code-cost/view",
    component: CodeCostViewComponent,
  },
  {
    path: "repair-material/code-cost/add-component",
    component: CodeCostComponent,
  },
  {
    path: "repair-material/mode-code-sets/add-component",
    component: ModeCodeSetsComponent,
  },
  {
    path: "repair-material/mode-code-sets/view",
    component: ModeCodeSetsViewComponent,
  },
  { path: "repair-material/staff", component: StaffComponent },
  { path: "repair-material/staff/add", component: StaffComponent },
  { path: "repair-material/staff/view", component: StaffViewComponent },
  { path: "location/add-location", component: AddLocationComponent },
  { path: "location/add-component", component: LocationCodeComponent },
  { path: "component/add-component", component: ComponentCodeComponent },
  { path: "contract", component: ContractComponent },
  { path: "edi-configuration", component: EdiConfigComponent },
  { path: "gas-tools", component: GasToolsComponent },
  { path: "gas-tools/add-component", component: GasToolsComponent },
  { path: "gas-tools/view", component: ViewGastoolComponent },
  { path: "location/view", component: ViewLocationComponent },
  { path: "component/view", component: ViewComponentComponent },
  // { path: 'gas-tools/add', component: AddGastoolComponent },
  // { path: 'loc7', component: ListGastoolComponent },
  { path: "gas-tools/view", component: ViewGastoolComponent },
  //{ path: 'loc9', component: ListEdiComponent },
  { path: "edi-configuration/edit", component: EditEdiComponent },
  { path: "edi-configuration/view", component: ViewEdiComponent },
  // { path: 'loc14', component: ListContractComponent },
  { path: "contract/repair", component: RepairContractComponent },
  { path: "contract/hour", component: HoursContractComponent },
  { path: "contract/part", component: PartsContractComponent },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class MastersRoutingModule {}
