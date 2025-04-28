import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { SortIconComponent } from '../../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../../shared/components/sortable-table/sortable-table.component';
import { TableColumnSort } from '../../../../models/table-col-sort';
import { MastersService } from '../../../../services/masters.service';
import { LIST_LOCATION_COLUMNS } from '../../../../table-configs/list-location.columns';

@Component({
  selector: 'app-list-location',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './list-location.component.html',
  styleUrls: ['./list-location.component.css'],
})
export class ListLocationComponent {
  searchForm: FormGroup;
  locationData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;

  columns: TableColumnSort[] = LIST_LOCATION_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize the filter form
    this.searchForm = this.fb.group({
      searchTerm: [''],
      status: ['All'],
      recordsPerPage: [10],
      currency: ['All'],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();
    this.getLocation();
  }

  editRow(row: any): void {
    console.log('Editing row:', row);
    // Your edit logic goes here
  }

  handleLinkClick(id: string): void {
    this.router.navigate(['masters/location/view']);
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

  getLocation() {
    this.locationData$ = this.masterService.viewLocation();
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {
      console.log('Form changes:', values);
    });
  }
}
