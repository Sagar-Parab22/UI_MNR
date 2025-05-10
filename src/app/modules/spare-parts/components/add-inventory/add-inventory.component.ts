import { Component, inject, OnInit } from '@angular/core';
import { AddVendorComponent } from '../add-vendor/add-vendor.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormArray,
} from '@angular/forms';
import { SparesService } from '../../services/spares.service';
import { InventoryService } from '../../services/inventory.service';
import { Router } from '@angular/router';
import { CombinedData, VendorData } from '../../models/inventoryData/inventory.interface';

@Component({
  selector: 'app-add-inventory',
  standalone: true,
  imports: [AddVendorComponent, ReactiveFormsModule],
  templateUrl: './add-inventory.component.html',
  styleUrl: './add-inventory.component.css',
})
export class AddInventoryComponent implements OnInit {
  inventoryForm!: FormGroup;
  vendorData: VendorData[] = [];

  SparesService = inject(SparesService)
  InventoryService = inject(InventoryService)
  router = inject(Router)

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.inventoryForm = this.fb.group({
      PartNo: ['', Validators.required],
      PartDescription: ['', Validators.required],
      CedexCode: ['', Validators.required],
      IsRefrigerant: [false],
      GasType: ['', Validators.required],
      MaxQuantity: [0],
      IsConsumable: [false],
    });

    // Subscribe to vendor data changes
    this.InventoryService.currentVendorsData.subscribe(vendors => {
      console.log('Received vendor data:', vendors);
      this.vendorData = vendors;
    });
  }

  submit() {
    if (this.inventoryForm.valid) {
      const formData = this.inventoryForm.value;
      
      // Update vendor data with inventory form data
      const updatedVendorData = this.vendorData.map(vendor => ({
        ...vendor,
        MaxQuantity: formData.MaxQuantity || 0,
        PartNo: formData.PartNo,
        CedexCode: formData.CedexCode,
        PartDescription: formData.PartDescription
      }));

      // Create the combined data object
      const combinedData: CombinedData = {
        ID: 0,
        PartNo: formData.PartNo,
        PartDescription: formData.PartDescription,
        CedexCode: formData.CedexCode,
        GasType: formData.GasType,
        Unit: formData.Unit,
        Category: formData.Category,
        SubCategory: formData.SubCategory,
        Location: formData.Location,
        Status: formData.Status,
        IsConsumable: formData.IsConsumable || false,
        IsRefrigerant: formData.IsRefrigerant || false,
        SiteID: 4,
        DeleteID: [],
        mnrtSparePartStockInventories: updatedVendorData
      };

      console.log('Combined Data:', combinedData);

      // Save inventory data first
      this.InventoryService.setInventoryData(formData);

      // Send the combined data
      this.SparesService.sendInventoryData(combinedData).subscribe({
        next: (response) => {
          console.log('Data saved successfully:', response);
          this.router.navigate(['/spare-parts/inventory']);
        },
        error: (error) => {
          console.error('Error saving data:', error);
        }
      });
    } else {
      this.markFormGroupTouched(this.inventoryForm);
    }
  }

  markFormGroupTouched(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }
}
