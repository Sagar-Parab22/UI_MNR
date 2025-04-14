import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-inventory-debit',
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule],
  templateUrl: './inventory-debit.component.html',
  styleUrl: './inventory-debit.component.css',
})
export class InventoryDebitComponent {
  editingIndex: number | null = null;

  rows = Array.from({ length: 9 }, () => ({
    partCode: 'JK5555',
    partName: 'Cooling Unit',
    partDescription: 'Machine Part',
    cedexCode: '58HD',
    openingQty: 'Yes',
    stockInQty: 1000,
    reservedQty: 1008,
    issuanceQty: 0,
    consumedQty: 8,
    availableQty: 2000,
    closingQty: 2000,
    totalDebitQty: 8,
    enterDebitQty: '',
    remark: '',
  }));

  editRow(index: number): void {
    this.editingIndex = index;
  }

  saveRow(index: number): void {
    console.log('Saving row:', this.rows[index]);
    this.editingIndex = null;
  }

  cancelEdit(): void {
    this.editingIndex = null;
  }
}
