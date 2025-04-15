import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-component',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-component.component.html',
  styleUrl: './list-component.component.css',
})
export class ListComponentComponent {
  rows = Array.from({ length: 2 }, () => ({
    componentCode: 'RBO',
    name: 'Roof bow',
    longName: 'RBO - Roof bow',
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
