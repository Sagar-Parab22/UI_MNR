import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-list-location',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './list-location.component.html',
  styleUrls: ['./list-location.component.css'],
})
export class ListLocationComponent {
  locationData$ = new Observable<any>();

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
  fb1: FormBuilder = inject(FormBuilder);

  rows = Array.from({ length: 5 }, () => ({
    locationCode: 'BLON',
    name: 'BLON',
    longName: 'BLON - Lorem Ipsum',
    status: 'Active',
  }));

  filteredRows = [...this.rows];

  searchForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: ['All'],
      recordsPerPage: [10],
    });

    // Apply filters on form value changes
    this.searchForm.valueChanges.subscribe(() => this.applyFilters());
  }

  getLocation() {
    this.locationData$ = this.masterService.viewGasTools();
  }

  applyFilters(): void {
    const { searchTerm, status, recordsPerPage } = this.searchForm.value;

    this.filteredRows = this.rows
      .filter((row) => {
        const matchesSearch =
          !searchTerm ||
          row.locationCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          row.longName.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus = status === 'All' || row.status === status;

        return matchesSearch && matchesStatus;
      })
      .slice(0, recordsPerPage);
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.locationCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
      this.applyFilters(); // Reapply filters after deletion
    }
  }

  openViewDataTab(row: any) {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('Location Code clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['masters/location/view']);
  }
}
