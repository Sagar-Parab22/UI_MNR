import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { LIST_CONTRACT_COLUMNS } from '../../../../table-configs/list-contract.columns';
import { LIST_REPAIR_STAFF_COLUMNS } from '../../../../table-configs/repair-staff.columns';

@Component({
  selector: 'app-staff-list',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './staff-list.component.html',
  styleUrl: './staff-list.component.css',
})
export class StaffListComponent {
  searchForm: FormGroup;
  staffData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true; //(row: any) => row.canDelete === true;

  columns: TableColumnSort[] = LIST_REPAIR_STAFF_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: ['All'],
      recordsPerPage: [10],
    });

    this.listenToFormChanges();
    this.getStaffList();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.Code}?`
    );
    if (confirmDelete) {
      //this.rows = this.rows.filter((r) => r !== row);
    }
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {
      console.log('Form changes:', values);
    });
  }

  getStaffList() {
    this.staffData$ = this.masterService.getStaffList();
  }
}
