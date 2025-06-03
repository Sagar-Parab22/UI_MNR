import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { VendorListComponent } from '../vendor-list/vendor-list.component';
import { MastersService } from '../../../masters/services/masters.service';
import { InventoryService } from '../../services/inventory.service';
import { SparesService } from '../../services/spares.service';
import { VendorFormItem, SparePartPayload } from '../../models/vendor/vendor.interface';
import { StockInventory, CombinedData, InventoryData } from '../../models/inventoryData/inventory.interface';

@Component({
  selector: 'app-add-vendor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, VendorListComponent, FormsModule],
  templateUrl: './add-vendor.component.html',
  styleUrl: './add-vendor.component.css',
})
export class AddVendorComponent implements OnInit {
  @Output() vendorAdded = new EventEmitter<VendorFormItem>();
  @Output() vendorsUpdated = new EventEmitter<VendorFormItem[]>();
  @Input() InventoryData: SparePartPayload;

  readonly masterService = inject(MastersService);
  readonly inventoryService = inject(InventoryService);
  readonly sparesService = inject(SparesService);

  vendorForm: VendorFormItem = {
    ID: 0,
    CurrencyID: 0,
    OpeningQuantity: 0,
    StockInQuantity: 0,
    Price: 0,
    Vendor: '',
    ManufacturerName: '',
    ManufacturerPartNo: '',
    MaxQuantity: 0,
    CedexCode: '',
    PartDescription: '',
    PartNo: '',
    AvailableQuantity: 0,
    ClosingQuantity: 0
  };

  currencies: any[] = [];
  isSubmitting = false;
  currencyList: any[] = [];
  vendorForms: VendorFormItem[] = [];
  isEditMode = false;
  isEditVendor = false;
  inventoryId: any;
  vendorList: any;
  vendorsId: any;


  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    this.loadCurrencies();
    this.route.queryParams.subscribe((params) => {
      this.inventoryId = Number(params['id']) || 0;
      this.isEditMode = this.inventoryId > 0;
      // if (this.isEditMode) {
        this.loadVendors();
      // }
    });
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

  refreshPage(): void {
    this.loadCurrencies();
    this.loadVendors();
    this.resetForm();
  }

  onVendorsUpdated(updatedVendors: VendorFormItem[]): void {
    this.vendorForms = [...updatedVendors];
  }

  addPart() {
    if (!this.InventoryData) {
      console.error('InventoryData is not initialized');
      return;
    }

    const inventoryData: InventoryData = {
      ID: this.InventoryData.ID || 0,
      PartNo: this.InventoryData.PartNo || "",
      PartDescription: this.InventoryData.PartDescription || "",
      CedexCode: this.InventoryData.CedexCode || "",
      GasType: this.InventoryData.GasType || "",
      IsConsumable: this.InventoryData.IsConsumable || false,
      IsRefrigerant: this.InventoryData.IsRefrigerant || false,
      SiteID: this.InventoryData.SiteID || 4,
      MaxQuantity: this.InventoryData.MaxQuantity || 0,
      DeleteID: this.InventoryData.DeleteID || []
    };

    this.sparesService.addParts(inventoryData).subscribe({
      next: (response) => {
        if (response?.ID) {
          this.InventoryData.ID = response.ID;
          this.addVendor();
        }
      },
      error: (error) => {
        console.error('Error adding part:', error);
      }
    });
  }

  newInventory() {
    if (!this.InventoryData || this.isEditMode) {
      this.InventoryData = {
        ID: this.inventoryId,
        PartNo: "",
        PartDescription: "",
        CedexCode: "",
        GasType: "",
        IsConsumable: false,
        IsRefrigerant: false,
        SiteID: 4,
        OpeningQuantity: 0,
        MaxQuantity: 0,
        Currency: 0,
        BuyingPrice: 0,
        mnrtSparePartStockInventories: [],
        DeleteID: []
      };
    }

    if (!this.isEditMode) {
      this.addPart();
    } else {
      this.addVendor();
    }
  }

  addVendor() {
    const stockInventory: StockInventory = {
      ID: this.vendorForm.ID || 0,
      CurrencyID: this.vendorForm.CurrencyID || 0,
      OpeningQuantity: this.vendorForm.OpeningQuantity || 0,
      StockInQuantity: this.vendorForm.StockInQuantity || 0,
      Price: this.vendorForm.Price || 0,
      Vendor: this.vendorForm.Vendor || "",
      ManufacturerName: this.vendorForm.ManufacturerName || "",
      ManufacturerPartNo: this.vendorForm.ManufacturerPartNo || "",
      MaxQuantity: this.vendorForm.MaxQuantity || 0,
      CedexCode: this.vendorForm.CedexCode || "",
      PartDescription: this.vendorForm.PartDescription || "",
      PartNo: this.vendorForm.PartNo || "",
      AvailableQuantity: this.vendorForm.OpeningQuantity || 0,
      ClosingQuantity: this.vendorForm.OpeningQuantity || 0
    };
  
    const combinedData: CombinedData = {
      ID: this.InventoryData.ID,
      PartNo: this.InventoryData.PartNo || "",
      PartDescription: this.InventoryData.PartDescription || "",
      CedexCode: this.InventoryData.CedexCode || "",
      GasType: this.InventoryData.GasType || "",
      IsConsumable: this.InventoryData.IsConsumable || false,
      IsRefrigerant: this.InventoryData.IsRefrigerant || false,
      SiteID: this.InventoryData.SiteID || 4,
      OpeningQuantity: this.InventoryData.OpeningQuantity || 0,
      MaxQuantity: this.InventoryData.MaxQuantity || 0,
      Currency: this.InventoryData.Currency || 0,
      BuyingPrice: this.InventoryData.BuyingPrice || 0,
      mnrtSparePartStockInventories: [
        ...(this.InventoryData.mnrtSparePartStockInventories || []),
        stockInventory
      ],
      DeleteID: this.InventoryData.DeleteID || [],
      Unit: "",
      Category: "",
      SubCategory: "",
      Location: "",
      Status: ""
    };
  
    this.isSubmitting = true;
    this.sparesService.addVendor(combinedData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.loadVendors(); 
      },
      error: (error) => {
        this.isSubmitting = false;
        console.error('Error adding vendor:', error);
      }
    });
  }
  

  onCurrencyChange(event: any): void {
    const selectedCurrency = this.currencyList.find(currency => currency.ID === Number(event.target.value));
    if (selectedCurrency) {
      this.vendorForm.CurrencyID = selectedCurrency.ID;
    }
  }

  // deleteVendor(id: number): void {
  //   if (confirm('Are you sure you want to delete this vendor?')) {
  //     if (this.InventoryData) {
  //       this.InventoryData.DeleteID = [...(this.InventoryData.DeleteID || []), id];
  //       this.InventoryData.mnrtSparePartStockInventories = 
  //         this.InventoryData.mnrtSparePartStockInventories.filter(vendor => vendor.ID !== id);
  //     }
  //     this.vendorForms = this.vendorForms.filter(vendor => vendor.ID !== id);
  //   }
  // }

  editVendor(vendor: VendorFormItem): void {
    debugger
    this.vendorForm = { ...vendor };

    this.vendorsId =  this.vendorForm.ID
    if(this.vendorsId !== 0){
      this.isEditVendor =  this.vendorsId > 0
    }
  }

  loadVendors(): void {
    debugger
    this.inventoryId =  this.InventoryData.ID;
    // if (this.inventoryId > 0) {
      this.sparesService.getVendorsList(this.inventoryId).subscribe({
        next: (vendors) => {
          this.vendorList = vendors;
          this.vendorsUpdated.emit(this.vendorForms);
        },
        error: (error) => {
          console.error('Error loading vendors:', error);
        }
      });
    // }
  }

  resetForm(): void {
    this.vendorForm = {
      ID: 0,
      CurrencyID: 0,
      OpeningQuantity: 0,
      StockInQuantity: 0,
      Price: 0,
      Vendor: '',
      ManufacturerName: '',
      ManufacturerPartNo: '',
      MaxQuantity: 0,
      CedexCode: '',
      PartDescription: '',
      PartNo: '',
      AvailableQuantity: 0,
      ClosingQuantity: 0
    };
    this.isEditMode = false;
  }
}