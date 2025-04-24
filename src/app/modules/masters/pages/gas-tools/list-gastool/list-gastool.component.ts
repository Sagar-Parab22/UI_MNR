import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MastersService } from '../../../services/masters.service';
import { Observable } from 'rxjs';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { sortByColumn } from '../../../../../shared/utils/sort.utils';
import { TableColumnSort } from '../../../models/table-col-sort';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';

@Component({
  selector: 'app-list-gastool',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './list-gastool.component.html',
  styleUrl: './list-gastool.component.css',
})
export class ListGastoolComponent {
  // Declare the filter form group
  filterForm: FormGroup;
  gasToolsData$ = new Observable<any>();

  columns: TableColumnSort[] = [
    {
      field: 'description',
      label: 'Description',
      isSortable: true,
      isLink: true,
    },
    { field: 'series', label: "N'Series", isSortable: true },
    { field: 'piece', label: "N'Piece", isSortable: true },
    { field: 'roleModels', label: 'Role Models', isSortable: true },
    { field: 'loud', label: 'Loud' },
    { field: 'controlDate', label: 'Control Date', isSortable: true },
    { field: 'purchaseDate', label: 'Purchase Date', isSortable: true },
  ];
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor() {}

  ngOnInit(): void {
    // Initialize the filter form
    this.filterForm = this.fb.group({
      search: [''],
      status: ['All'],
      recordsPerPage: [10],
      currency: ['All'],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();
    this.getGasTools();
  }

  // Edit row action
  editRow(row: any): void {
    console.log('Editing row:', row);
    // Implement your logic here (e.g., navigate to edit page, open modal, etc.)
  }

  // Delete action
  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.description}?`
    );
    if (confirmDelete) {
      //this.rows = this.rows.filter((r) => r !== row);
    }
  }

  getGasTools() {
    this.gasToolsData$ = this.masterService.viewGasTools();
  }

  // sortBy(column: string): void {
  //   const { sortedData, newDirection } = sortByColumn(
  //     this.rawData,
  //     column,
  //     this.sortDirection[column]
  //   );

  //   this.rawData = sortedData;
  //   this.sortDirection = { [column]: newDirection };
  //   this.gasToolsData$ = new Observable(observer => observer.next([...this.rawData]));
  // }

  // Listen to form changes and handle any necessary filtering or logic
  private listenToFormChanges(): void {
    this.filterForm.valueChanges.subscribe((values) => {
      console.log('Form changes:', values);
    });
  }
}
