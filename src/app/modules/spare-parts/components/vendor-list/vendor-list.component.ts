import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, OnInit, Output, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { VendorFormItem } from '../../models/vendor/vendor.interface';
import { SparesService } from '../../services/spares.service';
import { VendorData } from '../../models/inventoryData/inventory.interface';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule],
  templateUrl: './vendor-list.component.html',
  styleUrl: './vendor-list.component.css',
})
export class VendorListComponent implements OnInit, OnChanges {
  // Output events to communicate with parent
  @Output() vendorsUpdated = new EventEmitter<VendorFormItem[]>(); // Emits the updated vendor list
  @Output() editVendorEvent = new EventEmitter<VendorFormItem>(); // Emits a vendor for editing

  // Input property to receive vendor data from parent
  @Input() vendorForms: VendorFormItem[] = [];

  readonly sparesService = inject(SparesService);
  partNo: string | null = null;
  partDetails: any;
  inventoryID: number = 0;
  showVendors: boolean = false;
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const id = params['id'];
      this.inventoryID = id ? +id : 0;
      
      // Check if inventoryID is valid number
      if (!isNaN(this.inventoryID)) {
        if (this.inventoryID === 0) {
          this.showVendors = true;
        } else {
          this.showVendors = false;
          this.fetchPartDetails();
        }
      } else {
        this.inventoryID = 0;
        this.showVendors = true;
      }
    });

    this.vendorForms = this.vendorForms.map((vendor, index) => ({
      ...vendor,
      id: vendor.id || index + 1
    }));
  }

  fetchPartDetails(): void {
    this.sparesService.getPartById(this.inventoryID).subscribe({
      next: (data: any[]) => {
        this.partDetails = data;
        console.log('Fetched part details:', this.partDetails);
      },
      error: (err) => {
        console.error('Error fetching part details:', err);
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['vendorForms']) {
      // Ensure IDs are assigned properly
      if (this.vendorForms) {
        this.vendorForms = this.vendorForms.map((vendor, index) => ({
          ...vendor,
          id: vendor.id || index + 1
        }));
      }
    }
  }

  // Method to handle edit request and emit to parent
  editVendor(vendor: VendorFormItem): void {
    this.editVendorEvent.emit({...vendor});
  }

  // Method to handle delete with proper event emission
  deleteVendor(id: number): void {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.sparesService.deleteVendor(id).subscribe({
        next: () => {
          // Update local array and emit to parent
          const updatedVendors = this.vendorForms.filter(v => v.id !== id);
          this.vendorForms = [...updatedVendors];
          this.vendorsUpdated.emit(this.vendorForms);
        },
        error: (error) => {
          console.error('Error deleting vendor:', error);
        }
      });
    }
  }



}