import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { AddContainerComponent } from './pages/add-container/add-container.component';
import { ViewContainerListComponent } from './pages/view-container-list/view-container-list.component';
import { ViewContainerComponent } from './pages/view-container/view-container.component';
import { NotFoundComponent } from '../../shared/components/not-found/not-found.component';

const routes: Routes = [
  {path:'', component:ViewContainerListComponent},
  {path:'add', component:AddContainerComponent},
 // {path:'list', component:ViewContainerListComponent},
  {path:'edit/:id', component:AddContainerComponent},
  {path:'view/:id', component:ViewContainerComponent},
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
