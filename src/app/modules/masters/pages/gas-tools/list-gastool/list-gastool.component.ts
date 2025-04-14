import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-gastool',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-gastool.component.html',
  styleUrl: './list-gastool.component.css',
})
export class ListGastoolComponent {
  rows = Array.from({ length: 2 }, () => ({
    description: 'RBO',
    series: 32323,
    piece: 3334,
    roleModels: 423453,
    loud: 'dd',
    controlDate: '07 Feb 2023 12:00',
    purchaseDate: '09 Feb 2023 12:00',
  }));

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Implement your logic here
  }

  // Delete action
  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.locationCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
    }
  }
}
