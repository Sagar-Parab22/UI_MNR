import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { LIST_CODE_COST_COLUMNS } from '../../../../table-configs/code-cost.columns';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';

@Component({
  selector: 'app-code-cost-list',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    SortIconComponent,
    SortableTableComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './code-cost-list.component.html',
  styleUrl: './code-cost-list.component.css',
})
export class CodeCostListComponent {
  searchForm: FormGroup;
  codeCostData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_CODE_COST_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService); 
successMessage: string | null = null;
pendingDeleteCode: string | null = null;
pendingDeleteId: string | number | null = null;
pendingDeleteRow: any = null;
deleteMessage: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {

    this.sharedService.refresh$.subscribe(() => {
    this.getCodeCost();
    });

    this.sharedService.successMessage$.subscribe(message => {
      this.successMessage = message;
  
      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });
  }

  handleLinkClick(row: any): void {
    this.router.navigate(['masters/repair-material/code-cost/view'],{
      queryParams: { id: row.Id }
  });
  }

  editRow(row: any): void {
    this.router.navigate(['masters/repair-material/code-cost/add-component'], {
      queryParams: { id: row.Id }
    });
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.Code; // adjust if key is different
    this.pendingDeleteId = row.Id;
  }
  
  confirmDelete(): void {
    if (this.pendingDeleteRow?.Id) {
      this.masterService.deleteCodeCost(this.pendingDeleteRow.Id).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.Code} deleted successfully.`;
          this.getCodeCost();
          this.clearDeletePrompt();
        },
        error: (err) => {
          console.error('Delete failed:', err);
          this.clearDeletePrompt();
        }
      });
    }
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get('status')?.setValue(selectedValue);
    this.getCodeCost();
  }
  
  cancelDelete(): void {
    this.clearDeletePrompt();
  }
  
  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }
  
  deleteRow(row: any): void {
    this.pendingDeleteRow = row;
  }

  getCodeCost() {
    this.codeCostData$ = this.masterService.viewCodeCost();
  }
}
