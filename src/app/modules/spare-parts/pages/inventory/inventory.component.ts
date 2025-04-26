import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { InventoryListComponent } from '../../components/inventory-list/inventory-list.component';
import { InventoryFilesComponent } from './inventory-files/inventory-files.component';
import { InventoryFileListComponent } from './inventory-file-list/inventory-file-list.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-inventory',
  standalone: true,
  imports: [
    CommonModule,
    InventoryListComponent,
    InventoryFilesComponent,
    InventoryFileListComponent,
  ],
  templateUrl: './inventory.component.html',
  styleUrl: './inventory.component.css',
})
export class InventoryComponent {
  tabs = [
    { label: 'Spare Parts Inventory' },
    { label: 'Spare Parts Inventory Files' },
    // { label: 'Operator Mapping' },
    // { label: 'Repair staff' }
  ];

  activeTab = 0;

  constructor(private route: ActivatedRoute) {
    console.log(this.route.snapshot.url);
  }
}
