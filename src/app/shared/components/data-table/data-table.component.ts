import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { TableAction, TableColumn } from '../../models/dataTable.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlternateRowsDirective } from '../../directives/alternate-rows.directive';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule,FormsModule,AlternateRowsDirective],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.css'
})
export class DataTableComponent implements OnChanges{

  @Input() dataSource$!: Observable<any[]>;
  @Input() columns: TableColumn[] = [];
  @Input() actions: TableAction[] = [];
  @Input() searchText: string = '';
  @Input() filters: any = {};
  @Input() pageSize: number = 10;
  @Input() currentPage: number = 1;
  @Input() totalRecords: number = 0;
  
  @Output() actionClicked = new EventEmitter<{action: string, row: any}>();
  @Output() pageChanged = new EventEmitter<number>();
  @Output() pageSizeChanged = new EventEmitter<number>();
  
  filteredData$: Observable<any[]> = of([]); 
  availablePageSizes = [5, 10, 25, 50, 100];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['dataSource$'] && this.dataSource$) {
      this.filteredData$ = this.dataSource$.pipe(
        map(data => this.applyFilters(data))
      );
    }
  }
  onPageChange(page: number): void {
    this.currentPage = page;
    this.pageChanged.emit(page);
  }
  
  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.pageSizeChanged.emit(size);
  }

  applyFilters(data: any[]): any[] {
    let result = [...data];
    
    // Apply search
    if (this.searchText) {
      const searchLower = this.searchText.toLowerCase();
      result = result.filter(row => 
        this.columns.some(col => 
          String(row[col.key]).toLowerCase().includes(searchLower)
      ));
    }
    
    // Apply other filters
    for (const key in this.filters) {
      if (this.filters[key]) {
        result = result.filter(row => 
          String(row[key]).toLowerCase().includes(String(this.filters[key]).toLowerCase())
        );
      }
    }
    
    return result;
  }

  onActionClick(action: string, row: any): void {
    this.actionClicked.emit({action, row});
  }

  getCellColor(row: any, column: TableColumn): string {
    return column.color ? column.color(row) : 'text-gray-800';
  }
  
  getLink(row: any, column: TableColumn): string {
    return column.link ? column.link(row) : '';
  }
}
