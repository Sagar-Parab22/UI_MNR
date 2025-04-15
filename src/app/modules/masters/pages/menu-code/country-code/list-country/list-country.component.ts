import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-country',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-country.component.html',
  styleUrl: './list-country.component.css',
})
export class ListCountryComponent {
  rows = Array.from({ length: 4 }, () => ({
    countryCode: 'IN',
    countryName: 'INDIA',
    addedOn: '24 May 2021 13:17',
    addedBy: 'John Doe',
  }));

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
