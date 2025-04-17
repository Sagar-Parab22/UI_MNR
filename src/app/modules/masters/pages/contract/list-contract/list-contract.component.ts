import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-contract',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-contract.component.html',
  styleUrl: './list-contract.component.css',
})
export class ListContractComponent {

  constructor(private route:Router) {}

  editingIndex: number | null = null;
  rows = Array.from({ length: 4 }, () => ({
    contractCode: 'DEVC',
    operatorName: 'MAERSKLINE',
    contractType: 'Repair Code',
    validFrom: '10 Jan 25 05:30',
    validTill: '10 Jan 25 05:30',
  }));

  editRow(index: number): void {
    this.editingIndex = index;
  }
  // Delete action
  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.locationCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
    }
  }

  contractType(contract: string) {
    this.route.navigate(['/masters/contract/'+contract]);
  }
} 
