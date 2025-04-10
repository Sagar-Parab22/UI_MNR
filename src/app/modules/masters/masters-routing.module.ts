import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MasterComponent } from './master.component';
import { MenuCodeComponent } from './pages/menu-code/menu-code.component';
import { RepairMaterialComponent } from './pages/repair-material/repair-material.component';
import { ContractComponent } from './pages/contract/contract.component';
import { EdiConfigComponent } from './pages/edi-config/edi-config.component';
import { GasToolsComponent } from './pages/gas-tools/gas-tools.component';
import { CodeCostViewComponent } from './pages/repair-material/code-cost/code-cost-view/code-cost-view.component';
import { ModeCodeSetsViewComponent } from './pages/repair-material/mode-code-sets/mode-code-sets-view/mode-code-sets-view.component';
import { StaffViewComponent } from './pages/repair-material/staff/staff-view/staff-view.component';

const routes: Routes = [
  {path:'', component:MasterComponent},
  {path:'menu-code',component:MenuCodeComponent},
  {path:'repair-material',component:RepairMaterialComponent},
  {path:'repair-material/code-cost/view/:id',component:CodeCostViewComponent},
  {path:'repair-material/mode-code-sets/view/:id',component:ModeCodeSetsViewComponent},
  {path:'repair-material/staff/view/:id',component:StaffViewComponent},
  {path:'contract',component:ContractComponent},
  {path:'edi-configuration',component:EdiConfigComponent},
  {path:'gas-tools',component:GasToolsComponent},
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class MastersRoutingModule { }
