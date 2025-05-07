import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-inventory-file-list',
  standalone: true,
  imports: [CommonModule, RouterLink, NzIconModule],
  templateUrl: './inventory-file-list.component.html',
  styleUrl: './inventory-file-list.component.css',
})
export class InventoryFileListComponent {
  SparesService = inject(SparesService)


  files = [
    {
      po: 4234,
      gr: 34,
      fileName: 'SparePartStockList (1).xlsx',
      remark: 'sdfsdfsdfsd',
      status: 'Approved',
      user: 'John Doe',
    },
    {
      po: 4234,
      gr: 34,
      fileName: 'SparePartStockList (1).xlsx',
      remark: 'sdfsdfsdfsd',
      status: 'Pending',
      user: 'John Doe',
    },
    {
      po: 4234,
      gr: 34,
      fileName: 'SparePartStockList (1).xlsx',
      remark: 'sdfsdfsdfsd',
      status: 'Rejected',
      user: 'John Doe',
    },
  ];
}
