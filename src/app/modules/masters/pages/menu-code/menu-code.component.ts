import { Component } from '@angular/core';
import { ListComponentComponent } from './component-code/list-component/list-component.component';
import { AddComponentComponent } from './component-code/add-component/add-component.component';
import { LocationCodeComponent } from './location-code/location-code.component';
import { CommonModule } from '@angular/common';
import { ComponentCodeComponent } from './component-code/component-code.component';
import { CountryCodeComponent } from './country-code/country-code.component';

@Component({
  selector: 'app-menu-code',
  standalone: true,
  imports: [
    CommonModule,
    LocationCodeComponent,
    ComponentCodeComponent,
    CountryCodeComponent,
  ],
  templateUrl: './menu-code.component.html',
  styleUrl: './menu-code.component.css',
})
export class MenuCodeComponent {
  tabs = [
    { label: 'Location Code' },
    { label: 'Component Code' },
    { label: 'Country Code' },
    { label: 'City Code' },
    { label: 'Currency Code' },
    { label: 'Exchange Code' },
  ];

  activeTab = 0;
}
