import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { TableColumnSort } from '../../../models/table-col-sort';
import { MastersService } from '../../../services/masters.service';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { LIST_EDI_COLUMNS } from '../../../table-configs/list-edi.columns';
import { EdiResponse } from '../../../models/edi/edi.interface';

@Component({
  selector: 'app-list-edi',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SortIconComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './list-edi.component.html',
  styleUrl: './list-edi.component.css',
})
export class ListEdiComponent {

  operatorForm: FormGroup;
  rows: EdiResponse[] = [];
  canEditRow = true;
  canDeleteRow = true;
  columns: TableColumnSort[] = LIST_EDI_COLUMNS;
  showText: boolean = false;

  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.operatorForm = this.fb.group({
      ID: [''],
      operatorType: [''],
      emptyPool: [''],
    });

    this.masterService.getOperatorList('4'); // load operators
  }

  onOperatorChange(event: Event): void {
    const selectedOperator = (event.target as HTMLSelectElement).value;
    if (selectedOperator) {
      this.showText = true;
      this.getEdi();
    }
  }

  editRow(row: any): void {
    this.router.navigate(['masters/edi-configuration/edit']);
  }

  deleteRow(row: any): void {
    if (confirm(`Are you sure you want to delete ${row.locationCode}?`)) {
      // Implement delete logic here
      console.log('Deleting row:', row);
    }
  }

  openViewDataTab(row: any): void {
    this.router.navigate(['masters/edi-configuration/edit'], { state: { row } });
  }

  getEdi(): void {
    this.masterService.getedi().subscribe((response: any) => {
      if (Array.isArray(response)) {
        this.rows = response;
      } else if (response) {
        this.rows = [response];
      } else {
        this.rows = [];
      }

      // Set operatorType and emptyPool if available
      const firstRow = this.rows[0];
      this.operatorForm.patchValue({
        operatorType: firstRow?.operatorType || '',
        emptyPool: firstRow?.emptyPool || ''
      });
    });
  }
}
