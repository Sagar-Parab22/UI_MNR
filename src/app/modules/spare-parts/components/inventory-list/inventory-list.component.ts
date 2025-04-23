import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { InventoryThumbComponent } from '../inventory-thumb/inventory-thumb.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    InventoryThumbComponent,
    PaginationComponent,
  ],
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css',
})
export class InventoryListComponent {
  tableViewEnabled: boolean = false; // default to Table View
  isTableView = true;
  constructor(private router: Router) {}

  newInventory() {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('New Inventory clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['spares/inventory/add']);
  }

  catalogue() {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('Spare Parts Catalogue clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['spares/inventory/catalogue']);
  }
}
