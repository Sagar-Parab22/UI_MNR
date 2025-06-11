import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  inject,
  OnInit,
  Output,
  Input,
  OnChanges,
  SimpleChanges,
} from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { VendorFormItem, VendorStockData } from "../../models/vendor/vendor.interface";
import { SparesService } from "../../services/spares.service";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { MastersService } from "../../../masters/services/masters.service";

@Component({
  selector: "app-vendor-list",
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule],
  templateUrl: "./vendor-list.component.html",
  styleUrl: "./vendor-list.component.css",
})
export class VendorListComponent implements OnInit, OnChanges {
  // Output events to communicate with parent
  @Output() vendorsUpdated = new EventEmitter<VendorFormItem[]>(); // Emits the updated vendor list
  @Output() editVendorEvent = new EventEmitter<VendorFormItem>(); // Emits a vendor for editing

  // Input property to receive vendor data from parent
  @Input() vendorForms: VendorFormItem[] = [];

  @Input() vendorData: any[];

  readonly sparesService = inject(SparesService);
  partNo: string | null = null;
  inventoryID: number = 0;
  currencyList: any[] = [];
  vendorList: any;
  vendorStockDataArray: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private masterService: MastersService
  ) {
    this.loadCurrencies();
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const id = params["id"];
      this.inventoryID = id ? +id : 0;
    });

    this.vendorForms = this.vendorForms.map((vendor, index) => ({
      ...vendor,
      id: vendor.ID || index + 1,
    }));

    this.getVendorList();
  }

  ngOnChanges(changes: SimpleChanges): void {

    // if (changes['vendorData'] && this.vendorData?.length) {
    //     this.populateVendorStockData(this.vendorData);
    // }
    console.log("Vendor Data onchnages:", this.vendorData);

    if (changes['vendorData'] && this.vendorData?.length) {
      this.appendToVendorStockData(this.vendorData);
    }


    if (changes["vendorForms"]) {
      // Ensure IDs are assigned properly
      if (this.vendorForms) {
        this.vendorForms = this.vendorForms.map((vendor, index) => ({
          ...vendor,
          id: vendor.ID || index + 1,
        }));
      }
    }
  }

  getVendorList() {
    this.sparesService.getVendorsList(this.inventoryID).subscribe({
      next: (data: VendorStockData[]) => {
        // debugger;
        this.vendorList = data;
        this.populateVendorStockData(this.vendorList);
      },
      error: (err) => { },
    });
  }

  populateVendorStockData(vendorData: VendorStockData[]) {

    this.vendorStockDataArray = vendorData.map(
      ({ CurrencyName, CurrencyID, ID, ManufacturerName, ManufacturerPartNo, OpeningQuantity, Price, StockInQuantity, StockInventoryID, Vendor }) => ({
        CurrencyName,
        CurrencyID,
        ID,
        ManufacturerName,
        ManufacturerPartNo,
        OpeningQuantity,
        Price,
        StockInQuantity,
        StockInventoryID,
        Vendor
      })
    );

    console.log("Vendor Stock Data Array:", this.vendorStockDataArray);
  }

  appendToVendorStockData(vendorData: any[]): void {
    this.vendorStockDataArray = [
      ...this.vendorStockDataArray,
      ...vendorData
    ];

    console.log("Updated Vendor Stock Data Array:", this.vendorStockDataArray);
  }

  // Method to handle edit request and emit to parent
  editVendor(vendor: VendorFormItem): void {
    console.log("Edit Vendor:", vendor);
    this.editVendorEvent.emit({ ...vendor });
  }

  // Method to handle delete with proper event emission
  deleteVendor(id: number): void {
    if (confirm("Are you sure you want to delete this vendor?")) {
      this.sparesService.deleteVendor(id).subscribe({
        next: () => {
          // Update local array and emit to parent
          const updatedVendors = this.vendorForms.filter((v) => v.ID !== id);
          this.vendorForms = [...updatedVendors];
          this.vendorsUpdated.emit(this.vendorForms);
        },
        error: (error) => {
          // console.error("Error deleting vendor:", error);
        },
      });
    }
  }

  loadCurrencies(): void {
    this.masterService.viewCurrency().subscribe({
      next: (response: any) => {
        this.currencyList = response;
      },
      error: (error: any) => {
        // console.error("Error loading currencies:", error);
      },
    });
  }

  getCurrencyName(currencyId: number): string {
    const currency = this.currencyList.find((c) => c.ID === currencyId);
    return currency ? currency.Name : "";
  }
}
