import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './vendor-list.component.html',
  styleUrl: './vendor-list.component.css',
})
export class VendorListComponent {
  vendors = [
    {
      vendor: 'JIGAS',
      manufacturerName: 'KJDC',
      partNo: 'MHR',
      openingQty: 1000,
      stockQty: 1000,
      minQty: 5,
      buyingPrice: 5000,
      currency: 'MRU/MRU',
      status: 'Active',
    },
    {
      vendor: 'JIGAS',
      manufacturerName: 'KJDC',
      partNo: 'MHR',
      openingQty: 1000,
      stockQty: 1000,
      minQty: 5,
      buyingPrice: 5000,
      currency: 'MRU/MRU',
      status: 'Active',
    },
  ];

  editVendor(vendor: any): void {
    console.log('Edit clicked:', vendor);
  }

  deleteVendor(vendor: any): void {
    this.vendors = this.vendors.filter((v) => v !== vendor);
  }
}
