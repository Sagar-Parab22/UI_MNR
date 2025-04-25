import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { LIST_COUNTRY_COLUMNS } from '../../../../table-configs/list-country.columns';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { PaginationComponent } from '../../../../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-list-country',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
  ],
  templateUrl: './list-country.component.html',
  styleUrl: './list-country.component.css',
})
export class ListCountryComponent {
  countryData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_COUNTRY_COLUMNS;
  masterService = inject(MastersService);

  constructor() {}

  ngOnInit(): void {
    this.getCountry();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.countryCode}?`
    );
    if (confirmDelete) {
      // Implement delete logic here
      console.log('Deleting row:', row);
    }
  }

  getCountry() {
    this.countryData$ = this.masterService.viewCountry();
  }
}
