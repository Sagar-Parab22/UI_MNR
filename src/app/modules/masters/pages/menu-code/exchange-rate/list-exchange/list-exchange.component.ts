import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-exchange',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './list-exchange.component.html',
  styleUrl: './list-exchange.component.css',
})
export class ListExchangeComponent {
  rows = Array.from({ length: 4 }, () => ({
    currency: 'XOF/CFA Franc',
    isInvoice: '',
    isTarrif: '',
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
