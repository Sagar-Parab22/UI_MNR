import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../models/table-col-sort';
import { MastersService } from '../../../../masters/services/masters.service';
import { LIST_DEBIT_COLUMNS } from '../../../table-configs/debit.columns';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { SparesService } from '../../../services/spares.service';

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
