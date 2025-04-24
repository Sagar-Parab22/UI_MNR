import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inventory-mapping',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './inventory-mapping.component.html',
  styleUrl: './inventory-mapping.component.css',
})
export class InventoryMappingComponent {
  tableData = new Array(10); // your row data
  expandedRows: { [key: number]: boolean } = {};

  constructor(private router: Router) {}

  toggleRow(index: number) {
    this.expandedRows[index] = !this.expandedRows[index];
  }

  newMapping() {
    console.log('New Mapping clicked:');
    this.router.navigate(['spares/mapping/add']);
  }

  uploadStock() {
    console.log('Upload Stock clicked:');
    this.router.navigate(['spares/mapping/upload']);
  }
}
