import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-records-per-page',
  standalone: true,
  imports: [NzIconModule, CommonModule, FormsModule],
  templateUrl: './records-per-page.component.html',
  styleUrl: './records-per-page.component.css',
})
export class RecordsPerPageComponent {
  pageSizes = [10, 25, 50];
  selected = 10;

  @Output() pageSizeChange = new EventEmitter<number>();

  onChange(event: Event) {
    const value = parseInt((event.target as HTMLSelectElement).value, 10);
    this.selected = value;
    this.pageSizeChange.emit(value);
  }
}
