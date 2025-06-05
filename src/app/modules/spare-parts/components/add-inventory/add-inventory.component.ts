import { Component, inject, Input, OnInit } from "@angular/core";
import { AddVendorComponent } from "../add-vendor/add-vendor.component";
import { CommonModule } from "@angular/common";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  FormArray,
} from "@angular/forms";
import { SparesService } from "../../services/spares.service";
import { InventoryService } from "../../services/inventory.service";
import { Router, ActivatedRoute, RouterLink } from "@angular/router";
import {
  CombinedData,
  InventoryData,
  StockInventory,
  VendorData,
} from "../../models/inventoryData/inventory.interface";
import { getAuditFields } from "../../../../shared/utils/form.utils";
import { VendorFormItem } from "../../models/vendor/vendor.interface";
import { UppercaseDirective } from "../../../../shared/directives/uppercase.directive";

// Update CombinedData interface to match API
interface ApiCombinedData {
  ID: number;
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  GasType: string;
  IsConsumable: boolean;
  IsRefrigerant: boolean;
  SiteID: number;
  OpeningQuantity: number;
  MaxQuantity: number;
  Currency: number | null;
  BuyingPrice: number;
  mnrtSparePartStockInventories: StockInventory[];
  DeleteID: number[];
}

interface GasType {
  gasTypeId: string;
  gasTypeCode: string;
}

@Component({
  selector: "app-add-inventory",
  standalone: true,
  imports: [AddVendorComponent, ReactiveFormsModule, CommonModule, RouterLink, UppercaseDirective, UppercaseDirective],
  templateUrl: "./add-inventory.component.html",
  styleUrl: "./add-inventory.component.css",
})
export class AddInventoryComponent implements OnInit {
  inventoryForm!: FormGroup;
  vendorForms: VendorFormItem[] = [];
  vendorData: VendorData[] = [];
  isEditMode = false;
  inventoryId: string | null = null;
  operationType: string;
  sparepartsData: any;
  gasTypeList: GasType[] = [];
  message: 'Inventory added successfully!';

  SparesService = inject(SparesService);
  InventoryService = inject(InventoryService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  InventoryDatas: any;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    localStorage.clear();
    const isEditMode = this.route.snapshot.params["id"] ? true : false;

    this.inventoryForm = this.fb.group({
      PartNo: ["", Validators.required],
      PartDescription: ["", Validators.required],
      CedexCode: ["", Validators.required],
      IsRefrigerant: [false],
      GasType: [{ value: "", disabled: true }, Validators.required], // 🔹 Initially disabled
      MaxQuantity: ["", Validators.required],
      IsConsumable: [false],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    // Subscribe to IsRefrigerant change
    this.inventoryForm
      .get("IsRefrigerant")
      ?.valueChanges.subscribe((isRef: boolean) => {
        const gasControl = this.inventoryForm.get("GasType");
        if (isRef) {
          gasControl?.enable();
        } else {
          gasControl?.disable();
          gasControl?.reset(); // Optional: clear value when disabled
        }
      });

    // If Edit mode, fetch existing values
    this.route.queryParams.subscribe((params) => {
      this.inventoryId = params["id"];
      if (Number(this.inventoryId) > 0) {
        this.operationType = "Edit";

        this.SparesService.viewinventoryById(
          this.inventoryId as string
        ).subscribe(
          (data: any) => {
            this.sparepartsData = data[0];
            this.inventoryForm.patchValue(data[0]);
            if (!data[0]?.IsRefrigerant) {
              this.inventoryForm.get("GasType")?.disable();
            }
          },
          (error) => {
            console.error("Error fetching component data:", error);
          }
        );
      } else {
        this.operationType = "Add";
      }
    });

    // Load vendor data
    this.InventoryService.currentVendorsData.subscribe((vendors) => {
      console.log("Received vendor data:", vendors);
      this.vendorData = vendors;
    });

    this.getGasTypeList();
    this.SparesService.getVendors().subscribe((vendors) => {
      const vendorData: VendorData[] = vendors.map((vendor) => ({
        ID: vendor.ID || 0,
        Vendor: vendor.Vendor,
        ManufacturerName: vendor.ManufacturerName,
        ManufacturerPartNo: vendor.ManufacturerPartNo,
        OpeningQuantity: Number(vendor.OpeningQuantity) || 0,
        StockInQuantity: Number(vendor.StockInQuantity) || 0,
        Price: Number(vendor.Price) || 0,
        CurrencyID: vendor.CurrencyID || 0,
        CedexCode: "",
        PartDescription: "",
        PartNo: "",
        MaxQuantity: Number(vendor.MaxQuantity) || 0,
        AvailableQuantity: Number(vendor.OpeningQuantity) || 0,
        ClosingQuantity: Number(vendor.OpeningQuantity) || 0,
      }));
      this.vendorForms = vendors;
      this.InventoryService.setVendorsData(vendorData);
    });
  }

  private loadInventoryData(): void {
    const navigation = this.router.getCurrentNavigation();
    const state = navigation?.extras.state as { inventoryData: any };

    if (state?.inventoryData) {
      const data = state.inventoryData;
      this.inventoryForm.patchValue({
        PartNo: data.PartNo,
        PartDescription: data.PartDescription,
        CedexCode: data.CedexCode,
        IsRefrigerant: data.IsRefrigerant,
        GasType: data.GasType,
        MaxQuantity: data.MaxQuantity,
        IsConsumable: data.IsConsumable,
      });

      if (data.mnrtSparePartStockInventories) {
        this.vendorData = data.mnrtSparePartStockInventories;
        this.InventoryService.setVendorsData(this.vendorData);
      }
    }
  }

  getGasTypeList(): void {
    this.SparesService.getGasTypeList().subscribe({
      next: (data: GasType[]) => {
        this.gasTypeList = data;
        console.log("Gas types loaded:", this.gasTypeList);
      },
      error: (error) => {
        console.error("Error fetching gas type list:", error);
      },
    });
  }

  onVendorAdded(vendor: VendorFormItem): void {
    console.log("New vendor added:", vendor);
    this.InventoryDatas = this.inventoryForm.value.PartNo;
    // The vendor is already added to vendorForms through the service
  }

  onVendorsUpdated(vendors: VendorFormItem[]): void {
    console.log("Vendors updated:", vendors);
    this.vendorForms = vendors;
    this.InventoryDatas = this.inventoryForm.value;

  }

  InventoryDataGet(){
    this.InventoryDatas = this.inventoryForm.value;
  
  }
  

  onSubmit() {
    // if (this.inventoryForm.valid) {
    //   const formValues = this.inventoryForm.value;

    //   // Create stock inventories from vendor forms
    //   const stockInventories: StockInventory[] = this.vendorForms.map(
    //     (vendor: VendorFormItem) => ({
    //       ID: vendor.ID || 0,
    //       CurrencyID: Number(vendor.CurrencyID) || 1,
    //       OpeningQuantity: Number(vendor.OpeningQuantity) || 0,
    //       StockInQuantity: Number(vendor.StockInQuantity) || 0,
    //       StockOutQuantity: 0,
    //       CurrentStock: Number(vendor.OpeningQuantity) || 0,
    //       Price: Number(vendor.Price) || 0,
    //       Vendor: vendor.Vendor || "",
    //       ManufacturerName: vendor.ManufacturerName || "",
    //       ManufacturerPartNo: vendor.ManufacturerPartNo || "",
    //       MaxQuantity: Number(formValues.MaxQuantity) || 0,
    //       CedexCode: formValues.CedexCode || "",
    //       PartDescription: formValues.PartDescription || "",
    //       PartNo: formValues.PartNo || "",
    //       AvailableQuantity: Number(vendor.OpeningQuantity) || 0,
    //       ClosingQuantity: Number(vendor.OpeningQuantity) || 0,
    //     })
    //   );

    //   // Create the combined data object matching API structure
    //   const combinedData: CombinedData = {
    //     ID: this.isEditMode ? parseInt(this.inventoryId!) : 0,
    //     PartNo: formValues.PartNo || "",
    //     PartDescription: formValues.PartDescription || "",
    //     CedexCode: formValues.CedexCode || "",
    //     GasType: formValues.GasType || "",
    //     IsConsumable: formValues.IsConsumable || false,
    //     IsRefrigerant: formValues.IsRefrigerant || false,
    //     SiteID: 4,
    //     OpeningQuantity: Number(formValues.MaxQuantity) || 0,
    //     MaxQuantity: Number(formValues.MaxQuantity) || 0,
    //     Currency: formValues.Currency || null,
    //     BuyingPrice: formValues.BuyingPrice || 0,
    //     mnrtSparePartStockInventories: stockInventories,
    //     DeleteID: [],
    //     Unit: formValues.Unit || "",
    //     Category: formValues.Category || "",
    //     SubCategory: formValues.SubCategory || "",
    //     Location: formValues.Location || "",
    //     Status: formValues.Status || "",
    //   };

    //   console.log("Combined Data:", combinedData);

    //   const request$ = this.isEditMode
    //     ? this.SparesService.updateInventoryData(combinedData)
    //     : this.SparesService.sendInventoryData(combinedData);

    //   request$.subscribe({
    //     next: (response) => {
    //       this.router.navigate(["/spares/inventory"]);
    //       localStorage.clear();
    //     },
    //     error: (error) => {
    //       console.error("Error saving data:", error);
    //     },
    //   });
    // } else {
    //   this.markFormGroupTouched(this.inventoryForm);
    // }
    this.message
    this.router.navigate(["/spares/inventory"]);
  }

  markFormGroupTouched(formGroup: FormGroup | FormArray) {
    Object.keys(formGroup.controls).forEach((key) => {
      const control = formGroup.get(key);
      if (control instanceof FormGroup || control instanceof FormArray) {
        this.markFormGroupTouched(control);
      } else {
        control?.markAsTouched();
      }
    });
  }

  onReset() {
    this.inventoryForm.reset();
  }

  onCancel() {
    this.router.navigate(["/spares/inventory"]);
  }

  back() {
    this.router.navigate(["/spares/inventory"]);
  }
}
