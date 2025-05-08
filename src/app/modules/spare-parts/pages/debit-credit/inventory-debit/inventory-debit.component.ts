import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-inventory-debit',
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule],
  templateUrl: './inventory-debit.component.html',
  styleUrl: './inventory-debit.component.css',
})
export class InventoryDebitComponent implements OnInit{
  rows: any[] = [];
  editingIndex: number | null = null;

  SparesService = inject(SparesService)  
  // MastersService = inject(MastersService)  
  constructor(private sparesService: SparesService) {}
  // ngOnInit(): void {
  //   this.SparesService.getCredit1();
  //   this.MastersService.viewComponent()
  // }

  ngOnInit(): void {
    this.loadDebitData();
  }

  loadDebitData(): void {
    this.sparesService.getDebitList().subscribe(
      (data: any[]) => {
        this.rows = data;
      },
    );
  }
  
  editRow(index: number): void {
    this.editingIndex = index;
  }

  saveRow(index: number): void {
    // console.log('Saving row:', this.rows[index]);
    this.editingIndex = null;
  }

  cancelEdit(): void {
    this.editingIndex = null;
  }
}
 