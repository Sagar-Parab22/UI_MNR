import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  ReactiveFormsModule,
  FormsModule,
  FormGroup,
  FormBuilder,
  Validators,
} from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { VendorListComponent } from "../vendor-list/vendor-list.component";
import { MastersService } from "../../../masters/services/masters.service";
import { InventoryService } from "../../services/inventory.service";
import { SparesService } from "../../services/spares.service";
import {
  VendorFormItem,
  SparePartPayload,
} from "../../models/vendor/vendor.interface";
import {
  StockInventory,
  CombinedData,
  InventoryData,
} from "../../models/inventoryData/inventory.interface";

@Component({
  selector: "app-add-vendor",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    VendorListComponent,
    FormsModule,
  ],
  templateUrl: "./add-vendor.component.html",
  styleUrl: "./add-vendor.component.css",
})
export class AddVendorComponent implements OnInit {
  @Output() vendorAdded = new EventEmitter<VendorFormItem>();
  @Output() vendorsUpdated = new EventEmitter<VendorFormItem[]>();
  @Input() InventoryData: SparePartPayload;

  @Output()
  vendorAddedEvent = new EventEmitter();
  @ViewChild("vendorListRef") vendorListRef!: VendorListComponent;

  readonly masterService = inject(MastersService);
  readonly inventoryService = inject(InventoryService);
  readonly sparesService = inject(SparesService);

  vendorNewForm: FormGroup;
  vendorFormArray: any[] = [];
  selectedVendor: VendorFormItem | null = null;
  updatedVendorToSend: VendorFormItem | null = null;

  vendorForm: VendorFormItem = {
    ID: 0,
    CurrencyID: 0,
    OpeningQuantity: 0,
    StockInQuantity: 0,
    Price: 0,
    Vendor: "",
    ManufacturerName: "",
    ManufacturerPartNo: "",
    MaxQuantity: 0,
    CedexCode: "",
    PartDescription: "",
    PartNo: "",
    AvailableQuantity: 0,
    ClosingQuantity: 0,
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
    private readonly route: ActivatedRoute,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.loadCurrencies();
    this.initializeVendorForm();
    this.route.queryParams.subscribe((params) => {
      this.inventoryId = Number(params["id"]) || 0;
      this.isEditMode = this.inventoryId > 0;
      // if (this.isEditMode) {
      this.loadVendors();
      // }
    });

    //isEditVendor
  }

  initializeVendorForm() {
    this.vendorNewForm = this.fb.group({
      ID: [0],
      Vendor: ["", Validators.required],
      ManufacturerName: [""],
      ManufacturerPartNo: [""],
      OpeningQuantity: ["", [Validators.required, Validators.min(0)]],
      StockInQuantity: ["", [Validators.required, Validators.min(0)]],
      Price: ["", [Validators.required, Validators.min(0)]],
      CurrencyID: [0, Validators.required],
      CurrencyName: [""],
    });
  }

  loadCurrencies(): void {
    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        this.currencyList = response;
      },
      error: (error: any) => {
        console.error("Error loading currencies:", error);
      },
    });
  }

  onCurrencyChange(event: any): void {
    const selectedCurrency = this.currencyList.find(
      (currency) => currency.ID === Number(event.target.value)
    );
    if (selectedCurrency) {
      this.vendorForm.CurrencyID = selectedCurrency.ID;
    }

    if (selectedCurrency) {
      this.vendorNewForm.patchValue({
        CurrencyName: selectedCurrency.Name,
      });
    }
  }

  setFormValues(vendorData: any) {
    this.isEditVendor = true;
    this.selectedVendor = vendorData;
    this.vendorNewForm.patchValue({
      ID: vendorData.ID,
      Vendor: vendorData.Vendor,
      ManufacturerName: vendorData.ManufacturerName,
      ManufacturerPartNo: vendorData.ManufacturerPartNo,
      OpeningQuantity: vendorData.OpeningQuantity,
      StockInQuantity: vendorData.StockInQuantity,
      Price: vendorData.Price,
      CurrencyID: vendorData.CurrencyID,
      CurrencyName: vendorData.CurrencyName,
    });
    // If you need to select the currency in the dropdown
    if (vendorData.CurrencyID) {
      const currencyToSelect = this.currencyList.find(
        (c) => Number(c.ID) === Number(vendorData.CurrencyID)
      );
      this.vendorNewForm
        .get("CurrencyID")
        ?.setValue(currencyToSelect?.ID || null);
    }
  }

  addNewVendorRow(): void {
    const formValue = this.vendorNewForm.value;

    const vendorToSend: VendorFormItem = {
      ...this.selectedVendor,
      ...formValue,
      ID: this.selectedVendor?.ID || 0,
    };

    // 🔁 Send the row explicitly to child
    this.vendorListRef.updateOrAddVendorRow(vendorToSend);

    // reset
    this.vendorNewForm.reset();
    this.selectedVendor = null;
    this.isEditVendor = false;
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
      // console.error('InventoryData is not initialized');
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
      DeleteID: this.InventoryData.DeleteID || [],
    };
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
        DeleteID: [],
      };
    }

    if (!this.isEditMode) {
      this.addPart();
    } else {
      this.addVendor();
    }
  }

  addVendor() {
    if (!this.vendorsId) {
    }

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
      ClosingQuantity: this.vendorForm.OpeningQuantity || 0,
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
        stockInventory,
      ],
      DeleteID: this.InventoryData.DeleteID || [],
      Unit: "",
      Category: "",
      SubCategory: "",
      Location: "",
      Status: "",
    };

    this.isSubmitting = true;
    this.sparesService.addVendor(combinedData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.loadVendors();
        // this.resetVendorForm();
      },
      error: (error) => {
        this.isSubmitting = false;
      },
    });
  }

  // resetVendorForm(): void {
  //   this.vendorForm.Vendor = "";
  //   this.vendorForm.ManufacturerName = "";
  //   this.vendorForm.ManufacturerPartNo = "";
  //   this.vendorForm.OpeningQuantity = 0;
  //   this.vendorForm.StockInQuantity = 0;
  //   this.vendorForm.Price = 0;
  //   this.vendorForm.CurrencyID = 0;
  // }

  editVendor(vendor: VendorFormItem): void {
    this.vendorForm = { ...vendor };

    this.vendorsId = this.vendorForm.ID;
    if (this.vendorsId !== 0) {
      this.isEditVendor = this.vendorsId > 0;
    }
  }

  loadVendors(): void {
    if (!this.InventoryData || !this.InventoryData.ID) {
      return;
    }
    this.inventoryId = this.InventoryData.ID;
    // if (this.inventoryId > 0) {
    this.sparesService.getVendorsList(this.inventoryId).subscribe({
      next: (vendors) => {
        this.vendorList = vendors;
        this.vendorsUpdated.emit(this.vendorForms);
      },
      error: (error) => {
        console.error("Error loading vendors:", error);
      },
    });
    // }
  }

  resetForm(): void {
    // this.vendorForm = {
    //   ID: 0,
    //   CurrencyID: 0,
    //   OpeningQuantity: 0,
    //   StockInQuantity: 0,
    //   Price: 0,
    //   Vendor: "",
    //   ManufacturerName: "",
    //   ManufacturerPartNo: "",
    //   MaxQuantity: 0,
    //   CedexCode: "",
    //   PartDescription: "",
    //   PartNo: "",
    //   AvailableQuantity: 0,
    //   ClosingQuantity: 0,
    // };
    // this.isEditMode = false;
  }
}
