import { Component } from '@angular/core';
import { AddGastoolComponent } from './add-gastool/add-gastool.component';
import { ListGastoolComponent } from './list-gastool/list-gastool.component';

@Component({
  selector: 'app-gas-tools',
  standalone: true,
  imports: [AddGastoolComponent, ListGastoolComponent],
  templateUrl: './gas-tools.component.html',
  styleUrl: './gas-tools.component.css',
})
export class GasToolsComponent {}
