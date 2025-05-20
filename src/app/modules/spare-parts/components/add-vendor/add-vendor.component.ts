import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  AbstractControl,
  FormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { VendorListComponent } from '../vendor-list/vendor-list.component';
import { MastersService } from '../../../masters/services/masters.service';
import { InventoryService } from '../../services/inventory.service';
import { VendorData } from '../../models/inventoryData/inventory.interface';
import { SparesService } from '../../services/spares.service';
import { VendorFormItem } from '../../models/vendor/vendor.interface';

@Component({
  selector: 'app-add-vendor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, VendorListComponent, FormsModule],
  templateUrl: './add-vendor.component.html',
  styleUrl: './add-vendor.component.css',
})
export class AddVendorComponent implements OnInit {
  readonly masterService = inject(MastersService);
  readonly inventoryService = inject(InventoryService);
  readonly sparesService = inject(SparesService);

  @Output() vendorsUpdated = new EventEmitter<VendorData[]>();

  vendorForm: VendorFormItem = {
    id: 0,
    Vendor: '',
    ManufacturerName: '',
    ManufacturerPartNo: '',
    OpeningQuantity: '',
    StockInQuantity: '',
    Price: '',
    CurrencyID: 0,
    MaxQuantity: '',
    CurrencyCode: ''
  };

  currencies: any[] = [];
  isSubmitting = false;
  currencyList: any[] = [];
  vendorForms: VendorFormItem[] = [];
  isEditMode = false;

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.loadCurrencies();
    this.loadVendors();
  }

  loadCurrencies(): void {
    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        this.currencyList = response;
      },
      error: (error: any) => {
        console.error('Error loading currencies:', error);
      }
    });
  }

  saveVendors(): void {
    if (this.isEditMode) {
      this.sparesService.updateVendor(this.vendorForm);
      this.isEditMode = false;
    } else {
      const newId = this.vendorForms.length > 0 
        ? Math.max(...this.vendorForms.map(v => v.id)) + 1 
        : 1;
      
      const newVendor = {
        ...this.vendorForm,
        id: newId
      };
      
      this.sparesService.addVendor(newVendor);
      this.vendorForms = [...this.vendorForms, newVendor];
    }
    this.resetForm();
  }

  loadVendors(): void {
    const vendors = this.sparesService.getVendors();
    this.vendorForms = vendors.map((vendor, index) => ({
      ...vendor,
      id: vendor.id || index + 1
    }));
  }

  onCurrencyChange(event: any): void {
    debugger;
    const selectedCurrency = this.currencyList.find(currency => currency.ID === Number(event.target.value));
    if (selectedCurrency) {
      this.vendorForm.CurrencyID = selectedCurrency.ID;
      this.vendorForm.CurrencyCode = selectedCurrency.Name;
    }
  }

  deleteVendor(id: number): void {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.sparesService.deleteVendor(id);
      this.vendorForms = this.vendorForms.filter(vendor => vendor.id !== id);
    }
  }

  editVendor(vendor: VendorFormItem): void {
    this.vendorForm = { ...vendor };
    this.isEditMode = true;
  }

  resetForm(): void {
    this.vendorForm = {
      id: 0,
      Vendor: '',
      ManufacturerName: '',
      ManufacturerPartNo: '',
      OpeningQuantity: '',
      StockInQuantity: '',
      Price: '',
      CurrencyID: 0,
      MaxQuantity: '',
      CurrencyCode: ''
    };
    this.isEditMode = false;
  }
}