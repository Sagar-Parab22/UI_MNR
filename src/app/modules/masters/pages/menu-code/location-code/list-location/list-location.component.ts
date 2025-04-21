import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-location',
  standalone: true,
  imports: [NzIconModule, CommonModule, ReactiveFormsModule],
  templateUrl: './list-location.component.html',
  styleUrls: ['./list-location.component.css'],
})
export class ListLocationComponent {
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
