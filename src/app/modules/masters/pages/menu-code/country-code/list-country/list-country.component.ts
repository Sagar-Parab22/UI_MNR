import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-country',
  standalone: true,
  imports: [NzIconModule],
  templateUrl: './list-country.component.html',
  styleUrl: './list-country.component.css',
})
export class ListCountryComponent {}
