import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
} from '@angular/forms';
import { Router } from '@angular/router';
import { VendorListComponent } from '../vendor-list/vendor-list.component';
import { MastersService } from '../../../masters/services/masters.service';
import { InventoryService } from '../../services/inventory.service';

@Component({
  selector: 'app-add-vendor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, VendorListComponent],
  templateUrl: './add-vendor.component.html',
  styleUrl: './add-vendor.component.css',
})
export class AddVendorComponent implements OnInit {
  formArrayForm: FormGroup;

  masterService =  inject(MastersService)
  InventoryService = inject(InventoryService)
  @Output() vendorsUpdated = new EventEmitter<any[]>();

  
  constructor(private fb: FormBuilder, private router: Router) {}
  
  ngOnInit(): void {
    this.formArrayForm = this.fb.group({
      items: this.fb.array([this.createItem()]),
    });

    this.masterService.viewCurrency();
    
  }
  
  createItem(): FormGroup {
    return this.fb.group({
      Vendor: ['', Validators.required],
      ManufacturerName: ['', Validators.required],
      ManufacturerPartNo: [''],
      OpeningQuantity: ['', [Validators.pattern('^[0-9]*$')]],
      StockInQuantity: ['', [Validators.pattern('^[0-9]*$')]],
      Price: ['', [Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]],
      CurrencyID: [''],
      isActive: [true]
    });
  }
 
  addItem(): void {
    this.items.push(this.createItem());
    this.InventoryService.setVendorsData(this.formArrayForm.value.vendors);
    this.vendorsUpdated.emit(this.formArrayForm.value.vendors);
  }
  
  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }
  
  get items(): FormArray {
    return this.formArrayForm.get('items') as FormArray;
  }
  
  onSubmit(): void {
    if (this.formArrayForm.valid) {
      console.log('Form submitted successfully!', this.formArrayForm.value);
      // Add your service call to save the data
      // this.dataService.setFormArrayData(this.formArrayForm.value);
    } else {
      // Mark all controls as touched to trigger validation messages
      this.markFormGroupTouched(this.formArrayForm);
      console.log('Please correct the errors in the form.');
    }
  }

    saveVendors(): void {
    this.InventoryService.setVendorsData(this.formArrayForm.value.items);
    this.vendorsUpdated.emit(this.formArrayForm.value.items); // Emit updated vendors for the update view
    // this.router.navigate(['/inventory']); // Go back to inventory after adding/editing
  }
  
  // Helper method to mark all controls in a form group as touched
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