import { Component } from '@angular/core';
import { AddCountryComponent } from './add-country/add-country.component';
import { ListComponentComponent } from '../component-code/list-component/list-component.component';
import { ListCountryComponent } from './list-country/list-country.component';

@Component({
  selector: 'app-country-code',
  standalone: true,
  imports: [AddCountryComponent, ListCountryComponent],
  templateUrl: './country-code.component.html',
  styleUrl: './country-code.component.css',
})
export class CountryCodeComponent {}
