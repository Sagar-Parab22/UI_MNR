import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pending-approvals',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './pending-approvals.component.html',
  styleUrl: './pending-approvals.component.css',
})
export class PendingApprovalsComponent {
  files = Array(5).fill({
    poNumber: '4234',
    grNumber: '34',
    fileName: 'SparePartStockList (1).xlsx',
    remark: 'sdfsdfsdfsd',
    status: 'Pending',
    approver: '',
  });

  constructor(private router: Router) {}

  onFileClick() {
    console.log('File Name clicked:');
    this.router.navigate(['spares/inventory/file-view']);
  }

  onPO() {
    console.log('PO Number clicked:');
    this.router.navigate(['spares/inventory/po-view']);
  }

  deleteFile(file: any): void {
    this.files = this.files.filter((f) => f !== file);
  }
}
