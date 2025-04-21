import { Component } from '@angular/core';
import { AddCityComponent } from './add-city/add-city.component';
import { ListCityComponent } from './list-city/list-city.component';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-city-code',
  standalone: true,
  imports: [AddCityComponent, ListCityComponent, NzIconModule],
  templateUrl: './city-code.component.html',
  styleUrl: './city-code.component.css',
})
export class CityCodeComponent {}
