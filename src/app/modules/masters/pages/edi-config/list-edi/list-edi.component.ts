import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-edi',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-edi.component.html',
  styleUrl: './list-edi.component.css',
})
export class ListEdiComponent {
  rows = Array.from({ length: 2 }, () => ({
    ediType: 'MAERSK',
    frequency: '5 Minutes',
    address: 'afasdfadf@asdsad.com',
    operatorGeoCode: '6BD',
    status: 'Active',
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
