import { CommonModule } from '@angular/common';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';
import { MastersService } from '../../../../masters/services/masters.service';
import { Credit } from '../../../models/credit/credit.interface';
import { SortableTableComponent, TableColumnSort } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { Observable } from 'rxjs';
import { LIST_CREDIT_COLUMNS } from '../../../table-configs/credit.coulmns';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { SharedService } from '../../../../container/tabs/damage-estimation/damage-reporting/service/Estimation-DataShare.service';
import { SharedDataService } from '../../../../../shared/service/shared-data.service';
import { RecordsPerPageComponent } from '../../../../../shared/components/records-per-page/records-per-page.component';

@Component({
  selector: 'app-inventory-credit',
  standalone: true,
  imports: [CommonModule, FormsModule, NzIconModule, RecordsPerPageComponent,
    PaginationComponent, SortableTableComponent],
  templateUrl: './inventory-credit.component.html',
  styleUrl: './inventory-credit.component.css',
})
export class InventoryCreditComponent implements OnInit{
  rows: any[] = [];
  editingIndex: number | null = null;
  operationType: string;
  SparesService = inject(SparesService)  
  inventoryCredit$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  pageSize = 10;         
  currentPage = 1; 
  pagedRows: any[] = [];

  columns: TableColumnSort[] = LIST_CREDIT_COLUMNS;
  // MastersService = inject(MastersService)  
  constructor(private sparesService: SparesService, private sharedService: SharedDataService) {}
  // ngOnInit(): void {
  //   this.SparesService.getCredit1();
  //   this.MastersService.viewComponent()
  // }

  ngOnInit(): void {
    this.sharedService.refresh$.subscribe(() => {
      this.loadCreditData();
    });
    
    this.sharedService.successMessage$.subscribe(message => {
      this.successMessage = message;
  
      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });
  }

  onPageChanged(page: number): void {
    this.currentPage = page;
    this.updatePagedRows();
  }
  
  onPageSizeChanged(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  loadCreditData(): void {

    this.inventoryCredit$ = this.sparesService.getCreditList();

    this.sparesService.getCreditList().subscribe(
      (data: any[]) => {
        this.rows = data;
        this.updatePagedRows();  
      },
    );
  }

  updatePagedRows(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.pagedRows = this.rows.slice(startIndex, endIndex);
  }
  
  editRow(index: number): void {
    this.editingIndex = index;
  }

  saveRow(index: number): void {
    const updatedRow = this.rows[index];
  
    const creditBody: Credit = {
      Id: updatedRow.ID,
      Quantity: updatedRow.enterCreditQty,
      CrDrFlag: 'CREDIT',
      Remark: updatedRow.remark,
    };
  
    this.sparesService.updateCredit(creditBody).subscribe({
      next: () => {
        // Apply CREDIT addition without clearing the input fields
        updatedRow.ClosingQuantity += creditBody.Quantity;
        updatedRow.AvailableQuantity += creditBody.Quantity;
  
        this.editingIndex = null;
        this.sharedService.setSuccessMessage('Inventory Credited successfully.');
      },
      error: (err) => console.error('Update failed:', err),
    });
  }
  
  cancelEdit(): void {
    this.editingIndex = null;
  }

  handleLinkClick(event: any): void {
    console.log(event);
  }

  deleteRow(event: any): void {
    console.log(event);
  }



}
 