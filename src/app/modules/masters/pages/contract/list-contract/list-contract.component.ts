import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-contract',
  standalone: true,
  imports: [NzIconModule, CommonModule, ReactiveFormsModule],
  templateUrl: './list-contract.component.html',
  styleUrl: './list-contract.component.css',
})
export class ListContractComponent {
  filterForm: FormGroup; // Define the filter form
  editingIndex: number | null = null;

  // Sample data (can be replaced with an API call)
  rows = Array.from({ length: 4 }, () => ({
    contractCode: 'DEVC',
    operatorName: 'MAERSKLINE',
    contractType: 'Repair Code',
    validFrom: '10 Jan 25 05:30',
    validTill: '10 Jan 25 05:30',
  }));

  constructor(private route: Router, private fb: FormBuilder) {}

  ngOnInit(): void {
    // Initialize the form group
    this.filterForm = this.fb.group({
      search: [''],
      contractType: ['All'],
      recordsPerPage: ['10'],
    });

    this.filterForm.valueChanges.subscribe((values) => {
      this.filterRows(values);
    });
  }

  filterRows(filters: any): void {
    const { search, contractType } = filters;

    this.rows = Array.from({ length: 4 }, () => ({
      contractCode: 'DEVC',
      operatorName: 'MAERSKLINE',
      contractType: 'Repair Code',
      validFrom: '10 Jan 25 05:30',
      validTill: '10 Jan 25 05:30',
    })).filter((row) => {
      return (
        (contractType === 'All' || row.contractType === contractType) &&
        (search ? row.contractCode.includes(search) : true)
      );
    });
  }

  // Edit row action
  editRow(index: number): void {
    this.editingIndex = index;
  }

  // Delete action
  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
    }
  }

  // Navigate based on contract type (or other routing logic)
  contractType(contract: string) {
    this.route.navigate(['/masters/contract/' + contract]);
  }
}
