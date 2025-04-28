import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { TableColumn } from '../../models/dataTable.model';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { sortByColumn } from '../../utils/sort.utils';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from '../loader/loader.component';
import { RecordsPerPageComponent } from '../records-per-page/records-per-page.component';
import { PaginationComponent } from '../pagination/pagination.component';

export interface TableColumnSort {
  field: string; // name of the property in your row object
  label: string; // display name in the table
  isSortable?: boolean; // whether column is sortable
  isLink?: boolean; // whether value should be shown as hyperlink
}

@Component({
  selector: 'app-sortable-table',
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    LoaderComponent,
    RecordsPerPageComponent,
    PaginationComponent,
  ],
  templateUrl: './sortable-table.component.html',
  styleUrl: './sortable-table.component.css',
})
export class SortableTableComponent<T> implements OnChanges {
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;

  @Input() data$: Observable<T[]> = new Observable();
  @Input() columns: TableColumnSort[] = [];

  @Input() canEdit?: boolean;
  @Input() canDelete?: boolean;

  @Output() linkClick = new EventEmitter<any>();

  @Output() editRow = new EventEmitter<T>();
  @Output() deleteRow = new EventEmitter<T>();
  @Output() saveRowEvent = new EventEmitter<T>();

  private rawData: any[] = [];
  private tableDataSubject = new BehaviorSubject<any[]>([]);
  //tableData: any[] = [];
  tableData$: Observable<any[]> = this.tableDataSubject.asObservable();
  sortDirection: { [key: string]: 'asc' | 'desc' } = {};
  editingIndex: number | null = null;

  ngOnChanges(): void {
    this.data$.subscribe((data) => {
      this.rawData = [...data];
      //this.tableDataSubject.next(this.rawData);
      this.updateView();
    });
  }
  sort(column: string) {
    const { sortedData, newDirection } = sortByColumn(
      this.rawData,
      column as keyof T,
      this.sortDirection[column]
    );
    this.rawData = sortedData;
    this.sortDirection = { [column]: newDirection };
    //this.tableDataSubject.next([...this.rawData]);
    this.updateView();
  }

  handleEdit(row: T): void {
    this.editRow.emit(row);
  }

  handleDelete(row: T): void {
    this.deleteRow.emit(row);
  }
  paginate(data: T[]): T[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return data.slice(start, start + this.pageSize);
  }
  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updateView();
  }
  updateView(): void {
    this.totalPages = Math.ceil(this.rawData.length / this.pageSize);
    const pagedData = this.paginate(this.rawData);
    this.tableDataSubject.next(pagedData);
  }
  cancelEdit(): void {
    this.editingIndex = null;
  }

  // ✅ Added: To start editing a row
  startEdit(index: number): void {
    this.editingIndex = index;
  }

  // ✅ Added: To save a row
  saveRow(row: T): void {
    console.log('Saving row:', row);
    // this.saveRowEvent.emit(row);
    this.editingIndex = null;
  }
}
