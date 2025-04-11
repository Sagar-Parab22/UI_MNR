import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SparesComponent } from './spares.component';
import { DebitCreditComponent } from './pages/debit-credit/debit-credit.component';
import { InventoryMappingComponent } from './pages/inventory-mapping/inventory-mapping.component';
import { CerfaCertificateComponent } from './pages/cerfa-certificate/cerfa-certificate.component';
import { InventoryComponent } from './pages/inventory/inventory.component';

const routes: Routes = [
  {path:'', component:SparesComponent},
  {path:'inventory', component:InventoryComponent},
  {path:'dac', component:DebitCreditComponent},
  {path:'mapping', component:InventoryMappingComponent},
  {path:'cerfa', component:CerfaCertificateComponent},

]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class SparePartsRoutingModule { 

}
