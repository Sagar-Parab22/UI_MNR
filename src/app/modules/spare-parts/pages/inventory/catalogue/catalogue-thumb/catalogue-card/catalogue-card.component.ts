import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-catalogue-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalogue-card.component.html',
  styleUrl: './catalogue-card.component.css',
})
export class CatalogueCardComponent {
  items = [
    {
      status: 'In Stock',
      price: 50,
      code: 'JK5553',
      name: 'Side Panel',
      description1: 'Outer walls of the container',
      description2: 'Reefer Part',
      cedexCode: '58HD',
      warranty: 'In Warranty',
    },
    {
      status: 'Out of Stock',
      price: 50,
      code: 'JK5553',
      name: 'Side Panel',
      description1: 'Outer walls of the container',
      description2: 'Reefer Part',
      cedexCode: '58HD',
      warranty: 'In Warranty',
    },
    {
      status: 'In Stock',
      price: 50,
      code: 'JK5553',
      name: 'Side Panel',
      description1: 'Outer walls of the container',
      description2: 'Reefer Part',
      cedexCode: '58HD',
      warranty: 'In Warranty',
    },
    {
      status: 'Out of Stock',
      price: 50,
      code: 'JK5553',
      name: 'Side Panel',
      description1: 'Outer walls of the container',
      description2: 'Reefer Part',
      cedexCode: '58HD',
      warranty: 'In Warranty',
    },
  ];
}
