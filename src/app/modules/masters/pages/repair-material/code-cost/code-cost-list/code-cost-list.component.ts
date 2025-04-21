import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-code-cost-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './code-cost-list.component.html',
  styleUrl: './code-cost-list.component.css',
})
export class CodeCostListComponent {
  repairMaterialCodes = Array.from({ length: 5 }, () => ({
    repairMaterialCode: 'IRM',
    repairMaterialName: 'Iron Raw Material',
    currency: 'EURO',
    repairMaterialCost: 100,
    status: 'Active',
  }));

  filteredCodes = [...this.repairMaterialCodes];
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

    this.filteredCodes = this.repairMaterialCodes
      .filter((item) => {
        const searchMatch =
          !searchTerm ||
          item.repairMaterialCode
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          item.repairMaterialName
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
      this.repairMaterialCodes = this.repairMaterialCodes.filter(
        (r) => r !== row
      );
      this.applyFilters(); // Reapply filters after deletion
    }
  }
}
