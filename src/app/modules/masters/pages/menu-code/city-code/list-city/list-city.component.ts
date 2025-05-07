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
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';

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
  successMessage: string | null = null;

  columns: TableColumnSort[] = LIST_CITY_COLUMNS;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);

  constructor() {}

  ngOnInit(): void {
  
    this.sharedService.refresh$.subscribe(() => {
      this.getCity();
    });
    this.sharedService.successMessage$.subscribe(message => {
      this.successMessage = message;
  
      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });
  }

  deleteRow(row: any): void {
    console.log('Deleting row:', row);
    this.masterService.deleteCity(row.ID)
      .subscribe({
        next: (res) => {
          console.log('Delete successful:', res);
          this.getCity();
        },
        error: (err) => {
          console.error('Delete failed:', err);
        }
      });
  }

  getCity() {
    this.cityData$ = this.masterService.viewCity();
  }
}
