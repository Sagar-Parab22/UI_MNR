import { Component } from '@angular/core';
import { InventoryCardComponent } from './inventory-card/inventory-card.component';

@Component({
  selector: 'app-inventory-thumb',
  standalone: true,
  imports: [InventoryCardComponent],
  templateUrl: './inventory-thumb.component.html',
  styleUrl: './inventory-thumb.component.css',
})
export class InventoryThumbComponent {}
