import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-inventory-mapping',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-mapping.component.html',
  styleUrl: './inventory-mapping.component.css'
})
export class InventoryMappingComponent {
  tableData = new Array(10); // your row data
  expandedRows: { [key: number]: boolean } = {};
  
  toggleRow(index: number) {
    this.expandedRows[index] = !this.expandedRows[index];
  }
}
