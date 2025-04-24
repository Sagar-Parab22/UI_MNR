import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { TableColumn } from '../../models/dataTable.model';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { sortByColumn } from '../../utils/sort.utils';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from "../loader/loader.component";

export interface TableColumnSort {
  field: string;           // name of the property in your row object
  label: string;           // display name in the table
  isSortable?: boolean;    // whether column is sortable
  isLink?: boolean;        // whether value should be shown as hyperlink
}

@Component({
  selector: 'app-sortable-table',
  standalone: true,
  imports: [NzIconModule,CommonModule, LoaderComponent],
  templateUrl: './sortable-table.component.html',
  styleUrl: './sortable-table.component.css'
})
export class SortableTableComponent<T> implements OnChanges {
  @Input() data$: Observable<T[]> =  new Observable();
  @Input() columns: TableColumnSort[] = [];

  @Output() editRow = new EventEmitter<T>();
  @Output() deleteRow = new EventEmitter<T>();

  private rawData: any[] = [];
  private tableDataSubject = new BehaviorSubject<any[]>([]);
  //tableData: any[] = [];
  tableData$: Observable<any[]> = this.tableDataSubject.asObservable();
  sortDirection: { [key: string]: 'asc' | 'desc' } = {};
  
  ngOnChanges(): void {
    this.data$.subscribe(data => {
      this.rawData = [...data];
      this.tableDataSubject.next(this.rawData);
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
    this.tableDataSubject.next([...this.rawData]);
  }

  handleEdit(row: T): void {
    this.editRow.emit(row);
  }

  handleDelete(row: T): void {
    this.deleteRow.emit(row);
  }
 
}
