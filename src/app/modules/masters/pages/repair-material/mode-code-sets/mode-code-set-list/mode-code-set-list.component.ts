import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-mode-code-set-list',
  standalone: true,
  imports: [NzIconModule, CommonModule, ReactiveFormsModule],
  templateUrl: './mode-code-set-list.component.html',
  styleUrl: './mode-code-set-list.component.css',
})
export class ModeCodeSetListComponent {
  rows = Array.from({ length: 5 }, () => ({
    repairModeCode: 'MSK',
    repairModeCodeName: 'Mearsk',
    status: 'Active',
  }));

  filteredCodes = [...this.rows];
  searchForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: ['All'],
      recordsPerPage: [10],
    });

    this.searchForm.valueChanges.subscribe(() => this.applyFilters());
  }

  applyFilters(): void {
    const { searchTerm, status, recordsPerPage } = this.searchForm.value;

    this.filteredCodes = this.rows
      .filter((item) => {
        const searchMatch =
          !searchTerm ||
          item.repairModeCode
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          item.repairModeCodeName
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const statusMatch = status === 'All' || item.status === status;

        return searchMatch && statusMatch;
      })
      .slice(0, recordsPerPage);
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.repairMaterialCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
      this.applyFilters(); // Reapply filters after deletion
    }
  }
}
