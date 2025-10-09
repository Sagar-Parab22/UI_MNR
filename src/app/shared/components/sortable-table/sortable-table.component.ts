import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
} from "@angular/core";
import { BehaviorSubject, Observable, of } from "rxjs";
import { NzIconModule } from "ng-zorro-antd/icon";
import { sortByColumn } from "../../utils/sort.utils";
import { CommonModule } from "@angular/common";
import { LoaderComponent } from "../loader/loader.component";
import { RecordsPerPageComponent } from "../records-per-page/records-per-page.component";
import { PaginationComponent } from "../pagination/pagination.component";

export interface TableColumnSort {
  field: string; // name of the property in your row object
  label: string; // display name in the table
  isSortable?: boolean; // whether column is sortable
  isLink?: boolean; // whether value should be shown as hyperlink
}

@Component({
  selector: "app-sortable-table",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    LoaderComponent,
    RecordsPerPageComponent,
    PaginationComponent,
  ],
  templateUrl: "./sortable-table.component.html",
  styleUrl: "./sortable-table.component.css",
})
export class SortableTableComponent<T> implements OnChanges {
  currentPage = 1;
  pageSize = 10;
  totalPages = 1;
  rawDataLength = 0;

  @Input() data$: Observable<T[]> = new Observable();
  @Input() columns: TableColumnSort[] = [];

  @Input() canEdit?: boolean;
  @Input() canDelete?: boolean;
  @Input() showActions: boolean = true;
  @Input() searchValue: any;
  @Output() togglerow = new EventEmitter<any>();

  @Output() linkClick = new EventEmitter<any>();
  @Output() editRow = new EventEmitter<T>();
  @Output() deleteRow = new EventEmitter<T>();

  private rawData: any[] = [];
  private tableDataSubject = new BehaviorSubject<any[]>([]);
  tableData$: Observable<any[]> = this.tableDataSubject.asObservable();
  sortDirection: { [key: string]: "asc" | "desc" } = {};

  ngOnChanges(): void {
    this.data$.subscribe((data) => {
      this.rawData = [...data];
      this.updateView();
    });
  }

  private _searchTerm: string = "";

  @Input() set searchTerm(value: string) {
    this._searchTerm = value?.trim().toLowerCase() ?? "";

    if (!this._searchTerm) {
      return;
    }
    this._searchTerm = value?.toLowerCase() ?? "";
    this.updateView();
  }
  get searchTerm(): string {
    return this._searchTerm;
  }

  onToggleChange(row: any, event: Event): void {
    const input = event.target as HTMLInputElement; // ✅ type cast in TS file
    const checked = input.checked;
    this.onToggleActive(row, checked);
  }

  onToggleActive(row: any, value: boolean): void {
    const prev = row.IsActive;
    row.IsActive = value;
    this.togglerow.emit({ row, value });
  }

  onToggleClick(row: any, event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.togglerow.emit({ row, originalEvent: event });
  }

  sort(column: string) {
    const { sortedData, newDirection } = sortByColumn(
      this.rawData,
      column as keyof T,
      this.sortDirection[column]
    );
    this.rawData = sortedData;
    this.sortDirection = { [column]: newDirection };
    this.updateView();
  }

  handleEdit(row: T): void {
    this.editRow.emit(row);
  }

  onSearch(term: string): void {
    this.searchTerm = term.toLowerCase();
    this.updateView();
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

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updateView();
  }

  updateView(): void {
    let filtered = this.rawData;

    if (this.searchTerm.trim()) {
      filtered = this.rawData.filter((row) => {
        return this.columns.some((col) => {
          const val = row[col.field];
          return (
            val != null && String(val).toLowerCase().includes(this.searchTerm)
          );
        });
      });
    }
    this.rawDataLength = filtered.length;
    this.totalPages = Math.ceil(filtered.length / this.pageSize);
    const pagedData = this.paginate(filtered);
    this.tableDataSubject.next(pagedData);
  }
}
