import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  FormArray,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { VendorListComponent } from '../vendor-list/vendor-list.component';
import { MastersService } from '../../../masters/services/masters.service';
import { InventoryService } from '../../services/inventory.service';
import { VendorData } from '../../models/inventoryData/inventory.interface';
import { SparesService } from '../../services/spares.service';

interface VendorFormItem {
  Vendor: string;
  ManufacturerName: string;
  ManufacturerPartNo: string;
  OpeningQuantity: string;
  StockInQuantity: string;
  Price: string;
  CurrencyID: number;
  MaxQuantity: string;
}

@Component({
  selector: 'app-add-vendor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, VendorListComponent],
  templateUrl: './add-vendor.component.html',
  styleUrl: './add-vendor.component.css',
})
export class AddVendorComponent implements OnInit {
  formArrayForm: FormGroup;
  currencies: any[] = [];
  isSubmitting = false;
  currencyList: any[] = [];

  private readonly masterService = inject(MastersService);
  private readonly inventoryService = inject(InventoryService);
  SparesService = inject(SparesService)
  @Output() vendorsUpdated = new EventEmitter<VendorData[]>();

  constructor(
    private readonly fb: FormBuilder,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadCurrencies();
  }

  private initializeForm(): void {
    this.formArrayForm = this.fb.group({
      items: this.fb.array([this.createItem()]),
    });
  }
  
  private loadCurrencies(): void {
    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        debugger
        this.currencyList = response;
        console.log('Currencies loaded:', this.currencyList);
      },
      error: (error: any) => {
        console.error('Error loading currencies:', error);
      }
    });
  }
  
  createItem(): FormGroup {
    return this.fb.group({
      Vendor: ['', [Validators.required, Validators.minLength(2)]],
      ManufacturerName: ['', [Validators.required, Validators.minLength(2)]],
      ManufacturerPartNo: [''],
      OpeningQuantity: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      StockInQuantity: ['', [Validators.required, Validators.pattern('^[0-9]*$')]],
      Price: ['', [Validators.required, Validators.pattern('^[0-9]+(\\.[0-9]{1,2})?$')]],
      CurrencyID: [1, Validators.required],
      MaxQuantity: ['', [Validators.required, Validators.pattern('^[0-9]*$')]]
    });
  }
 
  addItem(): void {
    this.items.push(this.createItem());
  }
  
  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }
  
  get items(): FormArray {
    return this.formArrayForm.get('items') as FormArray;
  }

  saveVendors(): void {
    this.inventoryService.setVendorsData(this.formArrayForm.value.items);
    this.vendorsUpdated.emit(this.formArrayForm.value.items); // 
  }

  // getCurrency(): void {
  //   this.SparesService.getCurrencyList().subscribe({
  //     next: (data: any[]) => {
  //       debugger
  //       this.currencyList = data;
  //       console.log('Gas types loaded:', this.currencyList);
  //     },
  //     error: (error) => {
  //       console.error('Error fetching gas type list:', error);
  //     }
  //   });
  // }

  
  private markFormGroupTouched(formGroup: FormGroup | FormArray): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  getErrorMessage(control: AbstractControl): string {
    if (control.hasError('required')) {
      return 'This field is required';
    }
    if (control.hasError('pattern')) {
      return 'Please enter a valid number';
    }
    if (control.hasError('minlength')) {
      return 'Minimum length is 2 characters';
    }
    return '';
  }
}