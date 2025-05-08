import { CommonModule } from '@angular/common';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';
import { MastersService } from '../../../../masters/services/masters.service';

@Component({
  selector: 'app-inventory-credit',
  standalone: true,
  imports: [CommonModule, FormsModule, NzIconModule],
  templateUrl: './inventory-credit.component.html',
  styleUrl: './inventory-credit.component.css',
})
export class InventoryCreditComponent implements OnInit{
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
    this.loadCreditData();
  }

  loadCreditData(): void {
    this.sparesService.getCreditList().subscribe(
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
 