import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { VendorFormItem } from '../../models/vendor/vendor.interface';
import { SparesService } from '../../services/spares.service';
import { VendorData } from '../../models/inventoryData/inventory.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule, NzIconModule,FormsModule],
  templateUrl: './vendor-list.component.html',
  styleUrl: './vendor-list.component.css',
})
export class VendorListComponent implements OnInit {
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

  vendorForms: VendorFormItem[] = [];
  readonly sparesService = inject(SparesService);

  @Output() vendorsUpdated = new EventEmitter<VendorData[]>();


  ngOnInit(): void {
    debugger
    this.loadVendors();
  }

  editVendor(vendor: any): void {
    console.log('Edit clicked:', vendor);
  }

  deleteVendor(vendor: any): void {
    debugger
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.sparesService.deleteVendor(vendor);
      this.loadVendors();
    }
  }

  loadVendors(): void {
    this.vendorForms = this.sparesService.getVendors();
  }
}
