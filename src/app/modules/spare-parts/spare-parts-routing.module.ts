import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SparesComponent } from './spares.component';
import { DebitCreditComponent } from './pages/debit-credit/debit-credit.component';
import { InventoryMappingComponent } from './pages/inventory-mapping/inventory-mapping.component';
import { CerfaCertificateComponent } from './pages/cerfa-certificate/cerfa-certificate.component';
import { InventoryComponent } from './pages/inventory/inventory.component';
import { CatalogueComponent } from './pages/inventory/catalogue/catalogue.component';
import { PendingApprovalsComponent } from './pages/inventory/pending-approvals/pending-approvals.component';
import { InventoryFileViewComponent } from './pages/inventory/inventory-file-list/inventory-file-view/inventory-file-view.component';
import { InventoryPoViewComponent } from './pages/inventory/inventory-file-list/inventory-po-view/inventory-po-view.component';
import { AddVendorComponent } from './components/add-vendor/add-vendor.component';
import { AddInventoryComponent } from './components/add-inventory/add-inventory.component';
import { InventoryCreditComponent } from './pages/debit-credit/inventory-credit/inventory-credit.component';
import { InventoryDebitComponent } from './pages/debit-credit/inventory-debit/inventory-debit.component';
import { NewMappingComponent } from './pages/inventory-mapping/new-mapping/new-mapping.component';
import { UploadStockComponent } from './pages/inventory-mapping/upload-stock/upload-stock.component';
import { InventoryViewComponent } from './components/inventory-list/inventory-view/inventory-view.component';
import { VendorListComponent } from './components/vendor-list/vendor-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'inventory', pathMatch: 'full' },
  { path: 'inventory', component: InventoryComponent },
  { path: 'inventory/add', component: AddInventoryComponent },
  { path: 'inventory/catalogue', component: CatalogueComponent },
  { path: 'inventory/pending-approvals', component: PendingApprovalsComponent },
  { path: 'inventory/file-view', component: InventoryFileViewComponent },
  { path: 'inventory/po-view', component: InventoryPoViewComponent },
  { path: 'dac', component: DebitCreditComponent },
  { path: 'mapping', component: InventoryMappingComponent },
  { path: 'mapping/add', component: NewMappingComponent },
  { path: 'mapping/upload', component: UploadStockComponent },
  { path: 'cerfa', component: CerfaCertificateComponent },
  { path: 'inventory/loc5/:partNo', component: InventoryViewComponent },
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
})
export class SparePartsRoutingModule {}
