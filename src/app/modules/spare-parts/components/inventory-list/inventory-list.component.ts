import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { InventoryThumbComponent } from '../inventory-thumb/inventory-thumb.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { MastersService } from '../../../masters/services/masters.service';
import { SparesService } from '../../services/spares.service';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../models/table-col-sort';
import { LIST_INVENTORY_COLUMNS } from '../../../masters/table-configs/list-inventory.column';
import { SortableTableComponent } from '../../../../shared/components/sortable-table/sortable-table.component';

interface SparePart {
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  IsRefrigerant: boolean;
  OpeningQuantity: number;
  StockInQuantity: number;
  ReservedQuantity: number;
  IssuanceQuantity: number;
  ConsumedQuantity: number;
}

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    InventoryThumbComponent,
    PaginationComponent,
    SortableTableComponent
  ],
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css',
})
export class InventoryListComponent implements OnInit {
  tableViewEnabled: boolean = false;
  isTableView = true;
  @Input() partNo: string;
  spareParts: SparePart[] = [];
  loading: boolean = false;
  error: string | null = null;
  columns: TableColumnSort[] = LIST_INVENTORY_COLUMNS;
  sparePartsList$ = new Observable<any>();
  canEditRow = true;
  canDeleteRow = true;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;

  private readonly sparesService = inject(SparesService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.loadSpareParts();
  }

  private loadSpareParts(): void {
    this.sparePartsList$ = this.sparesService.getSpareParts();
  }

  newInventory(): void {
    this.router.navigate(['spares/inventory/add']);
  }

  catalogue(): void {
    this.router.navigate(['spares/inventory/catalogue']);
  }

  cancelDelete(): void {
    this.clearDeletePrompt();
  }

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }

  deleteRow(row: any): void {
    debugger; 
    this.pendingDeleteRow = row;

  }
  promptDelete(row: any): void {
    // this.pendingDeleteCode = row.currencyCode; // adjust if key is different
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.sparesService.deleteStockInventory(this.pendingDeleteRow.ID).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.currencyCode} deleted successfully.`;
          this.loadSpareParts();
          this.clearDeletePrompt();
        },
        error: (err) => {
          console.error('Delete failed:', err);
          this.clearDeletePrompt();
        }
      });
    }
  }

  goToPartView(partNo: string): void {
    this.router.navigate(['spares/inventory/edit', partNo]);
  }

  editPart(partNo: any): void {
     
    this.router.navigate(['spares/inventory/add'], {
      queryParams: { id: partNo.ID }
    });
  }

  deletePart(partNo: string): void {
    // TODO: Implement delete functionality
    console.log('Delete part:', partNo);
  }

  addStock(partNo: string): void {
    // TODO: Implement add stock functionality
    console.log('Add stock for part:', partNo);
  }
}
