import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../models/table-col-sort';
import { SparesService } from '../../../services/spares.service';
import { LIST_CREDIT_COLUMNS } from '../../../table-configs/credit.coulmns';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';

@Component({
  selector: 'app-inventory-credit',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './inventory-credit.component.html',
  styleUrl: './inventory-credit.component.css',
})
export class InventoryCreditComponent {
  editingIndex: number | null = null;

  creditData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  canSaveRow = true;

  columns: TableColumnSort[] = LIST_CREDIT_COLUMNS;
  spareService = inject(SparesService);
  fb: FormBuilder = inject(FormBuilder);
  rows: any;

  ngOnInit(): void {
    this.getCredit();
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

  getCredit() {
    this.creditData$ = this.spareService.viewCredit();
  }
}
