import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-code-cost-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './code-cost-list.component.html',
  styleUrl: './code-cost-list.component.css',
})
export class CodeCostListComponent {
  rows = Array.from({ length: 5 }, () => ({
    repairMaterialCode: 'IRM',
    repairMaterialName: 'Iron Raw Material',
    currency: 'EURO',
    repairMaterialCost: 100,
    status: 'Active',
  }));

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
    }
  }
}
