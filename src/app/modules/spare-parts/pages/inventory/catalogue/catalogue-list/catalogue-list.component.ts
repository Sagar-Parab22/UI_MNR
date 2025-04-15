import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-catalogue-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './catalogue-list.component.html',
  styleUrl: './catalogue-list.component.css',
})
export class CatalogueListComponent {
  rows = Array.from({ length: 10 }).map(() => ({
    // sample placeholder row data
  }));
}
