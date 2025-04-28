import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { LIST_CURRENCY_COLUMNS } from '../../../../table-configs/list-currency.columns';
import { PaginationComponent } from '../../../../../../shared/components/pagination/pagination.component';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';

@Component({
  selector: 'app-list-currency',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
  ],
  templateUrl: './list-currency.component.html',
  styleUrl: './list-currency.component.css',
})
export class ListCurrencyComponent {
  currencyData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_CURRENCY_COLUMNS;
  masterService = inject(MastersService);

  constructor() {}

  ngOnInit(): void {
    this.getCurrency();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.currencyCode}?`
    );
    if (confirmDelete) {
      // Implement delete logic here
      console.log('Deleting row:', row);
    }
  }

  getCurrency() {
    this.currencyData$ = this.masterService.viewCurrency();
  }
}
