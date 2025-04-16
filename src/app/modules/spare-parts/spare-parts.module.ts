import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SparePartsRoutingModule } from './spare-parts-routing.module';
import { SparesComponent } from './spares.component';
import { Router, RouterModule } from '@angular/router';
import { routes } from '../../app.routes';
import { HttpClient } from '@angular/common/http';



@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    SparePartsRoutingModule,
    RouterModule.forChild(routes)
  ]
})
export class SparePartsModule { }
