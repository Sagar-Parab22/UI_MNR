import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import {
  SortableTableComponent,
  TableColumnSort,
} from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { MastersService } from '../../../../services/masters.service';
import { LIST_CITY_COLUMNS } from '../../../../table-configs/list-city.columns';
import { PaginationComponent } from '../../../../../../shared/components/pagination/pagination.component';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';

@Component({
  selector: 'app-list-city',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    PaginationComponent,
  ],
  templateUrl: './list-city.component.html',
  styleUrl: './list-city.component.css',
})
export class ListCityComponent {
  cityData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_CITY_COLUMNS;
  masterService = inject(MastersService);

  constructor() {}

  ngOnInit(): void {
    this.getCity();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.cityCode}?`
    );
    if (confirmDelete) {
      // Implement delete logic here
      console.log('Deleting row:', row);
    }
  }

  getCity() {
    this.cityData$ = this.masterService.viewCity();
  }
}
