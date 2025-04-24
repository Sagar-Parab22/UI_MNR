import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-inventory-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-card.component.html',
  styleUrl: './inventory-card.component.css',
})
export class InventoryCardComponent {
  items = [
    {
      status: 'REFRIGERANT',
      code: 'JK5553',
      name: 'Machine Part 3',
      cedexCode: '58H3',
      openingQty: 1003,
      stockInQty: 1008,
      reservedQty: 3,
      issuanceQty: 6,
      consumedQty: 9,
      inWarrantyQty: 250,
      noWarrantyQty: 750,
      warranty: 'In Warranty',
    },
    {
      status: '',
      code: 'JK5553',
      name: 'Machine Part 3',
      cedexCode: '58H3',
      openingQty: 1003,
      stockInQty: 1008,
      reservedQty: 3,
      issuanceQty: 6,
      consumedQty: 9,
      inWarrantyQty: 250,
      noWarrantyQty: 750,
      warranty: 'In Warranty',
    },
  ];
}
