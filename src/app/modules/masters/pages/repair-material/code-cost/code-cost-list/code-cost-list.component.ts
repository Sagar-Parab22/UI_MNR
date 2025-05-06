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
  ],
  templateUrl: './code-cost-list.component.html',
  styleUrl: './code-cost-list.component.css',
})
export class CodeCostListComponent {
  codeCostData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;

  columns: TableColumnSort[] = LIST_CODE_COST_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);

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
    console.log('Editing row:', row);
    this.router.navigate(['masters/repair-material/code-cost/add-component'], {
      queryParams: { id: row.Id }
    });
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
    );
    if (confirmDelete) {
      //this.rows = this.rows.filter((r) => r !== row);
    }
  }

  getCodeCost() {
    this.codeCostData$ = this.masterService.viewCodeCost();
  }
}
