import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { VendorFormItem } from '../../models/vendor/vendor.interface';
import { SparesService } from '../../services/spares.service';
import { VendorData } from '../../models/inventoryData/inventory.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule],
  templateUrl: './vendor-list.component.html',
  styleUrl: './vendor-list.component.css',
})
export class VendorListComponent implements OnInit, OnChanges {
  @Input() vendorForms: VendorFormItem[] = [];
  readonly sparesService = inject(SparesService);

  @Output() vendorsUpdated = new EventEmitter<VendorData[]>();

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['vendorForms']) {
      // Ensure each vendor has a unique ID if not already set
      this.vendorForms = this.vendorForms.map((vendor, index) => ({
        ...vendor,
        id: vendor.id || index + 1
      }));
    }
  }

  editVendor(vendor: VendorFormItem): void {
    console.log('Edit clicked:', vendor);
  }

  deleteVendor(id: number): void {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.sparesService.deleteVendor(id);
      this.vendorsUpdated.emit();
    }
  }
}
