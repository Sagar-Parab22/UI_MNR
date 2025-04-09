import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MasterComponent } from './master.component';
import { MenuCodeComponent } from './pages/menu-code/menu-code.component';
import { RepairMaterialComponent } from './pages/repair-material/repair-material.component';
import { ContractComponent } from './pages/contract/contract.component';
import { EdiConfigComponent } from './pages/edi-config/edi-config.component';
import { GasToolsComponent } from './pages/gas-tools/gas-tools.component';

const routes: Routes = [
  {path:'', component:MasterComponent},
  {path:'menu-code',component:MenuCodeComponent},
  {path:'repair-material',component:RepairMaterialComponent},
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
