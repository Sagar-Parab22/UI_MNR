import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { Observable } from 'rxjs';
import { SortIconComponent } from '../../../../../shared/components/sort-icon/sort-icon.component';
import { SortableTableComponent } from '../../../../../shared/components/sortable-table/sortable-table.component';
import { TableColumnSort } from '../../../models/table-col-sort';
import { MastersService } from '../../../services/masters.service';
import { LIST_CONTRACT_COLUMNS } from '../../../table-configs/list-contract.columns';

@Component({
  selector: 'app-list-contract',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: './list-contract.component.html',
  styleUrl: './list-contract.component.css',
})
export class ListContractComponent {
  editingIndex: number | null = null;
  maerskForm!: FormGroup;
  contractData$ = new Observable<any>(); 

  canEditRow = true;
  canDeleteRow = true; //(row: any) => row.canDelete === true;

  columns: TableColumnSort[] = LIST_CONTRACT_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);

  constructor(private route: Router) {}

  ngOnInit(): void {
    // Initialize the form with default values and validations
    this.maerskForm = this.fb.group(
      {
        search: [''],
        contractType: ['All'],
        contractValidFrom: ['', Validators.required],
        contractValidTill: ['', Validators.required],
        recordsPerPage: [10],
      },
      { validators: this.dateTimeRangeValidator } // Apply custom validator on the entire form group
    );
    this.getContract();
  }

  // Custom validator to ensure end date is after start date
  dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = new Date(control.get('contractValidFrom')?.value);
    const endDate = new Date(control.get('contractValidTill')?.value);

    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      if (endDate <= startDate) {
        return { dateTimeRange: true };
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.maerskForm.invalid) {
      this.maerskForm.markAllAsTouched();
      return;
    }

    console.log('Form Submitted ✅');
    console.log(this.maerskForm.value);
  }

  editRow(index: number): void {
    this.editingIndex = index;
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
    );
    if (confirmDelete) {
      //this.rows = this.rows.filter((r) => r !== row);
    }
  }
  
  getContractList(event: any) {
    debugger;
    const selectedValue = (event.target as HTMLSelectElement).value;

    if (selectedValue === 'repair') {
      this.contractData$ = this.masterService.getRepairList();
    } else if (selectedValue === 'part') {
      this.contractData$ = this.masterService.getPartList();
    } else if (selectedValue === 'hour') {
      this.contractData$ = this.masterService.getHourList();
    }
  }

  getContract() {
    this.contractData$ = this.masterService.getContract();
  }

  contractType(contract: string) {
    this.route.navigate(['/masters/contract/' + contract]);
  }
}
