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
import { VendorDataService } from "../../services/vendor-data.service";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";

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
  imports: [
    AddVendorComponent,
    ReactiveFormsModule,
    CommonModule,
    RouterLink,
    UppercaseDirective,
    UppercaseDirective,
  ],
  templateUrl: "./add-inventory.component.html",
  styleUrl: "./add-inventory.component.css",
})
export class AddInventoryComponent implements OnInit {
  inventoryForm!: FormGroup;
  vendorForms: VendorFormItem[] = [];
  vendorData: VendorData[] = [];
  // vendorStockData: VendorFormItem[] = [];
  isEditMode = false;
  inventoryId: string | null = null;
  operationType: string;
  sparepartsData: any;
  gasTypeList: GasType[] = [];
  message = "Inventory added successfully!";
  isSubmitting = false;

  SparesService = inject(SparesService);
  sharedService2 = inject(SharedDataService2);
  InventoryService = inject(InventoryService);
  vendorDataService = inject(VendorDataService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  InventoryDatas: any;
  partVendorData: any;
  userID: number = 4;
  stockInventoryID: number = 0;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    // localStorage.clear();
    this.vendorDataService.vendorStock$.subscribe((vendorStockData) => {
      this.partVendorData = {
        ID: 0,
        mnrtSparePartStockInventories: vendorStockData,
      };
      console.log("Save Object", this.partVendorData);
    });

    this.route.queryParamMap.subscribe((params) => {
      const idParam = params.get("id");
      this.stockInventoryID = idParam ? +idParam : 0; // convert to number safely
      console.log("ID from query param:", this.stockInventoryID);
      this.isEditMode = this.stockInventoryID > 0;
    });

    // const isEditMode = this.route.snapshot.params["id"] ? false : true;
    this.initializeForm(this.isEditMode);
    this.disableGasType();
    // Load existing value
    this.getSparePartsData();
    // Load existing value
    this.loadVendorData();
    this.getGasTypeList();
    this.getVendorsData();

    this.sharedService2.statusMessage$.subscribe(
      (msg) => (this.statusMessage = msg)
    );
    this.sharedService2.statusType$.subscribe(
      (type) => (this.statusType = type)
    );

    console.log("isEditMode", this.isEditMode);
  }

  getVendorsData() {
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

  loadVendorData() {
    // Load vendor data
    this.InventoryService.currentVendorsData.subscribe((vendors) => {
      // console.log("Received vendor data:", vendors);
      this.vendorData = vendors;
    });
  }

  getSparePartsData() {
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
  }

  initializeForm(isEditMode: boolean) {
    this.inventoryForm = this.fb.group({
      ID: [0],
      PartNo: ["", Validators.required],
      PartDescription: ["", Validators.required],
      CedexCode: ["", Validators.required],
      IsRefrigerant: [false],
      GasType: [{ value: "", disabled: true }, Validators.required], // 🔹 Initially disabled
      MaxQuantity: ["", Validators.required],
      IsConsumable: [false],
      SiteID: [4],
      mnrtSparePartStockInventories: this.fb.array([]),
      DeleteID: this.fb.array([]),
      //...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });

    if (this.stockInventoryID > 0) {
      this.inventoryForm.patchValue({ ID: this.stockInventoryID });
    }
  }

  disableGasType() {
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
  }

  // onAddVendor(vendorData: any) { // This is not required
  //   // console.log('In add inventory',vendorData);
  //   this.partVendorData = {
  //     ID: 0,
  //     mnrtSparePartStockInventories: vendorData
  //   }
  //   console.log('In add inventory', this.partVendorData);
  // }

  onSubmit() {
    if (this.stockInventoryID > 0) {
      this.inventoryForm.patchValue({ ID: this.stockInventoryID });
    }
    //console.log('inventory form', this.stockInventoryID);
    if (this.inventoryForm.valid) {
      console.log("inventory form", this.inventoryForm.value);

      this.SparesService.addParts(
        this.inventoryForm.value,
        this.userID
      ).subscribe({
        next: (response: any) => {
          if (response?.ID) {
            this.saveVendors(Number(response.ID));
            const message =
              response.description || "Inventory added successfully.";
            const type = response.type === "ERROR" ? "error" : "success";
            this.sharedService2.setStatusMessage(message, type);
          }
        },
        error: (error) => {
          const message = error?.error?.description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
        },
      });
    }
  }

  checkCode(event: any): void {
    const code = event.target.value?.trim();
    if (!code) return;
    this.SparesService.getSpareParts().subscribe({
      next: (response: any) => {
        const existingCode = response.find(
          (item: any) => item.PartNo?.toLowerCase() === code.toLowerCase()
        );
        if (existingCode) {
          this.inventoryForm.get("PartNo")?.setErrors({ duplicate: true });
        } else {
          this.inventoryForm.get("PartNo")?.setErrors(null);
        }
      },
      error: (error) => {
        console.error("Error checking code:", error);
      },
    });
  }

  saveVendors(inventoryID: number) {
    this.partVendorData.ID = inventoryID;

    console.log("vendor data in save vendors", this.partVendorData);
    this.SparesService.addVendor(this.partVendorData).subscribe({
      next: (response) => {
        this.isSubmitting = false;
        this.router.navigate(["/spares/inventory"]);
      },
      error: (error) => {
        this.message = "Failed to save vendors!";
      },
    });

    //this.message;
    //   this.router.navigate(["/spares/inventory"]);
  }

  // private loadInventoryData(): void {
  //   const navigation = this.router.getCurrentNavigation();
  //   const state = navigation?.extras.state as { inventoryData: any };

  //   if (state?.inventoryData) {
  //     const data = state.inventoryData;
  //     this.inventoryForm.patchValue({
  //       PartNo: data.PartNo,
  //       PartDescription: data.PartDescription,
  //       CedexCode: data.CedexCode,
  //       IsRefrigerant: data.IsRefrigerant,
  //       GasType: data.GasType,
  //       MaxQuantity: data.MaxQuantity,
  //       IsConsumable: data.IsConsumable,
  //     });

  //     if (data.mnrtSparePartStockInventories) {
  //       this.vendorData = data.mnrtSparePartStockInventories;
  //       this.InventoryService.setVendorsData(this.vendorData);
  //     }
  //   }
  // }

  getGasTypeList(): void {
    this.SparesService.getGasTypeList().subscribe({
      next: (data: GasType[]) => {
        this.gasTypeList = data;
        // console.log("Gas types loaded:", this.gasTypeList);
      },
      error: (error) => {
        // console.error("Error fetching gas type list:", error);
      },
    });
  }

  onVendorAdded(vendor: VendorFormItem): void {
    // console.log("New vendor added:", vendor);
    this.InventoryDatas = this.inventoryForm.value.PartNo;
    // The vendor is already added to vendorForms through the service
  }

  onVendorsUpdated(vendors: VendorFormItem[]): void {
    // console.log("Vendors updated:", vendors);
    this.vendorForms = vendors;
    this.InventoryDatas = this.inventoryForm.value;
  }

  InventoryDataGet() {
    this.InventoryDatas = this.inventoryForm.value;
  }

  // onSubmit() {
  //   this.message;
  //   this.router.navigate(["/spares/inventory"]);
  // }

  // markFormGroupTouched(formGroup: FormGroup | FormArray) {
  //   Object.keys(formGroup.controls).forEach((key) => {
  //     const control = formGroup.get(key);
  //     if (control instanceof FormGroup || control instanceof FormArray) {
  //       this.markFormGroupTouched(control);
  //     } else {
  //       control?.markAsTouched();
  //     }
  //   });
  // }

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
