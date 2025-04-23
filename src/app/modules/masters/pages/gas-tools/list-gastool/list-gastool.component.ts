import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-gastool',
  standalone: true,
  imports: [NzIconModule, CommonModule, ReactiveFormsModule],
  templateUrl: './list-gastool.component.html',
  styleUrl: './list-gastool.component.css',
})
export class ListGastoolComponent {
  // Declare the filter form group
  filterForm: FormGroup;

  // Rows of data to be displayed in the table
  rows = Array.from({ length: 2 }, () => ({
    description: 'RBO',
    series: 32323,
    piece: 3334,
    roleModels: 423453,
    loud: 'dd',
    controlDate: '07 Feb 2023 12:00',
    purchaseDate: '09 Feb 2023 12:00',
  }));

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // Initialize the filter form
    this.filterForm = this.fb.group({
      search: [''],
      status: ['All'],
      recordsPerPage: [10],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();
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
      this.rows = this.rows.filter((r) => r !== row);
    }
  }

  // Listen to form changes and handle any necessary filtering or logic
  private listenToFormChanges(): void {
    this.filterForm.valueChanges.subscribe((values) => {
      console.log('Form changes:', values);
      // TODO: Implement filtering logic based on the form values (e.g., search or status filter)
      // Example: this.rows = filterRowsBasedOnValues(values);
    });
  }
}
