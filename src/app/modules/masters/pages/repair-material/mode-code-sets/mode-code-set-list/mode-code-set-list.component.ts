import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { MODE_CODE_SET_COLUMNS } from '../../../../table-configs/mode-code-set.columns';
import { Router } from '@angular/router';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';

@Component({
  selector: 'app-mode-code-set-list',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './mode-code-set-list.component.html',
  styleUrl: './mode-code-set-list.component.css',
})
export class ModeCodeSetListComponent {
  searchForm: FormGroup;
  modeCodeSetList$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true; //(row: any) => row.canDelete === true;

  columns: TableColumnSort[] = MODE_CODE_SET_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: ['All'],
      recordsPerPage: [10],
    });

    this.listenToFormChanges();
    this.getModeCodeSet();
  }

  handleLinkClick(id: string): void {
    this.router.navigate(['masters/repair-material/mode-code-sets/view/:id']);
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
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

  getModeCodeSet() {
    // this.modeCodeSetList$ = this.masterService.viewModeCodeSet();
  }
}
