import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-city',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './list-city.component.html',
  styleUrl: './list-city.component.css',
})
export class ListCityComponent {
  rows = Array.from({ length: 4 }, () => ({
    cityCode: 'MUM',
    cityName: 'IN',
    countryCode: 'INDIA',
    countryName: '',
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
