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
  imports: [
    CommonModule,
    NzIconModule,
    FormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './inventory-debit.component.html',
  styleUrl: './inventory-debit.component.css',
})
export class InventoryDebitComponent {
  editingIndex: number | null = null;

  debitData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  canSaveRow = true;

  columns: TableColumnSort[] = LIST_DEBIT_COLUMNS;
  spareService = inject(SparesService);
  fb: FormBuilder = inject(FormBuilder);
  rows: any;

  ngOnInit(): void {
    this.getDebit();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
  }

  saveRow(row: any): void {
    console.log('Saving row:', row);
    // Call API to update the row if needed
  }

  deleteRow(row: any): void {
    console.log('Deleting row:', row);
    // Call API to delete the row if needed
  }

  handleLinkClick(linkData: any): void {
    console.log('Clicked link:', linkData);
  }

  handleSaveRow(row: any): void {
    console.log('Saved row:', row);
    // Save row logic
  }

  cancelEdit(row: any): void {
    console.log('Cancel row:', row);
  }

  getDebit() {
    this.debitData$ = this.spareService.viewDebit();
  }
}
