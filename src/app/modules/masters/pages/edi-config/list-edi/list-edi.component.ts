import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { TableColumnSort } from '../../../models/table-col-sort';
import { MastersService } from '../../../services/masters.service';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { LIST_EDI_COLUMNS } from '../../../table-configs/list-edi.columns';

@Component({
  selector: 'app-list-edi',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SortIconComponent,
    SortableTableComponent,
    ReactiveFormsModule 
  ],
  templateUrl: './list-edi.component.html',
  styleUrl: './list-edi.component.css',
})
export class ListEdiComponent {

  operatorForm: FormGroup;
  ediData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_EDI_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor(private router: Router) {}

 ngOnInit(): void {
  this.operatorForm = this.fb.group({
    ID: ['']  // operator ID
  });

  this.masterService.getOperatorList('4'); // load operators

  // this.operatorForm.get('ID')?.valueChanges.subscribe(id => {
  //   if (id) {
  //     this.getEdi(id);
  //   } else {
  //     this.ediData$ = new Observable<any>(); // clear data if no operator
  //   }
  // });
}

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.locationCode}?`
    );
    if (confirmDelete) {
      // Implement delete logic here
      console.log('Deleting row:', row);
    }
  }

  openViewDataTab(row: any) {
    console.log('EDI Type clicked:');
    this.router.navigate(['masters/edi-configuration/edit']);
  }

  getEdi() {
    this.ediData$ = this.masterService.viewEdi();
  }
}
