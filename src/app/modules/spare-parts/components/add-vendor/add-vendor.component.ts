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
    MaxQuantity: ''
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
      this.sparesService.addVendor(this.vendorForm);
      console.log(this.vendorForm);
      this.vendorForms.push(this.vendorForm);
    this.loadVendors();

    }
    this.resetForm();
    this.loadVendors();
  }


  loadVendors(): void {
    this.vendorForms = this.sparesService.getVendors();
  }

  deleteVendor(id: number): void {
    if (confirm('Are you sure you want to delete this vendor?')) {
      this.sparesService.deleteVendor(id);
      this.loadVendors();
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
      MaxQuantity: ''
    };
    this.isEditMode = false;
  }
}