import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AddContainerComponent } from './pages/external-container/add-container/add-container.component';
import { ViewContainerListComponent } from './pages/external-container/view-container-list/view-container-list.component';
import { ViewContainerComponent } from './pages/external-container/view-container/view-container.component';
import { NotFoundComponent } from '../../shared/components/not-found/not-found.component';
import { DepotContainerComponent } from './pages/depot-container/depot-container.component';
import { AddDepotContainerComponent } from './pages/depot-container/add-depot-container/add-depot-container.component';
import { PendingEstimationComponent } from './pages/pending-estimation/pending-estimation.component';
import { ContainerComponent } from './container.component';
//import { ExternalContainerComponent } from './pages/external-container/external-container.component';

const routes: Routes = [
  {path:'', component:ContainerComponent},
  {path:'add', component:AddContainerComponent},
  {path:'list', component:ViewContainerListComponent},
  {path:'edit/:id', component:AddContainerComponent},
  {path:'view/:id', component:ViewContainerComponent},
  {path:'depot',component:DepotContainerComponent},
  {path:'depot/add',component:AddDepotContainerComponent},
  {path:'pending-est',component:PendingEstimationComponent},
  {path:'**', component:NotFoundComponent}
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    RouterModule.forChild(routes)
  ]
})
export class ContainerRoutingModule { }
