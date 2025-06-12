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
import { VendorDataService } from "../../services/vendor-data.service";
import { ConfirmDeleteComponent } from "../../../../shared/components/confirm-delete/confirm-delete.component";

@Component({
  selector: "app-vendor-list",
  standalone: true,
  imports: [CommonModule, NzIconModule, FormsModule, ConfirmDeleteComponent],
  templateUrl: "./vendor-list.component.html",
  styleUrl: "./vendor-list.component.css",
})
export class VendorListComponent implements OnInit, OnChanges {
  // Output events to communicate with parent
  @Output() vendorsUpdated = new EventEmitter<VendorFormItem[]>(); // Emits the updated vendor list
  @Output() editVendorEvent = new EventEmitter<VendorFormItem>(); // Emits a vendor for editing

  // Input property to receive vendor data from parent
  @Input() vendorForms: VendorFormItem[] = [];
  private _vendorData: VendorFormItem[] = [];

  @Input() // not required
  set vendorData(value: VendorFormItem[]) {
    if (value && Array.isArray(value)) {
      this._vendorData = [...value]; // clone to avoid mutation
      this.vendorStockDataArray = [...this._vendorData];
      //console.log('SETTER fired → vendorStockDataArray updated:', this.vendorStockDataArray);
    }
  }

  vendorDataService = inject(VendorDataService);
  readonly sparesService = inject(SparesService);
  partNo: string | null = null;
  inventoryID: number = 0;
  currencyList: any[] = [];
  vendorList: any;
  vendorStockDataArray: any[] = [];
  pendingDeleteVendor: VendorFormItem | null = null;
  pendingDeleteIndex: number | null = null;
  vendorName: string = "";

  constructor(
    private route: ActivatedRoute,
    private masterService: MastersService
  ) {
    this.loadCurrencies();
  }
  get vendorData(): VendorFormItem[] {
    return this._vendorData;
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
  }

  trackById(index: number, item: any): any {
    return item.ID;
  }

  updateOrAddVendorRow(vendor: VendorFormItem): void {
    if (!vendor) return;

    if (vendor.ID && vendor.ID !== 0) {
      // 🔁 Update existing backend row
      const index = this.vendorStockDataArray.findIndex(v => v.ID === vendor.ID);
      if (index !== -1) {
        this.vendorStockDataArray[index] = { ...vendor };
      }
    } else {
      // ➕ Add new row
      this.vendorStockDataArray = [...this.vendorStockDataArray, { ...vendor }];
    }
    // Always trigger rebind
    this.vendorStockDataArray = [...this.vendorStockDataArray];

    this.vendorDataService.setVendorStockData(this.vendorStockDataArray);
  }

  triggerDelete(vendor: VendorFormItem, index: number): void {
  
    vendor.SingleDeleteID =vendor.ID
    vendor.ID=this.inventoryID;

    this.vendorName = vendor.Vendor; // Store the vendor name for the delete confirmation
    this.pendingDeleteVendor = vendor;
    this.pendingDeleteIndex = index;
  }

  deleteNewVendor(index: number): void {
    this.vendorStockDataArray.splice(index, 1);
    this.vendorStockDataArray = [...this.vendorStockDataArray]; // Force UI update

    this.vendorDataService.setVendorStockData(this.vendorStockDataArray);
  }

  confirmDelete(): void {

    if (!this.pendingDeleteVendor || this.pendingDeleteIndex === null) return;
    this.vendorName = this.pendingDeleteVendor.Vendor

    if (this.pendingDeleteVendor.ID === 0) {
      this.deleteNewVendor(this.pendingDeleteIndex);
    } else {
      this.deleteVendor(this.pendingDeleteVendor.ID, this.pendingDeleteVendor);
    }
    this.clearPendingDelete();
  }

  cancelDelete(): void {
    this.clearPendingDelete();
  }

  private clearPendingDelete(): void {
    this.pendingDeleteVendor = null;
    this.pendingDeleteIndex = null;
  }

  // Method to handle edit request and emit to parent
  editVendor(vendor: VendorFormItem): void {
    // console.log("Edit Vendor:", vendor);
    if (vendor.ID !== 0) {
      this.editVendorEvent.emit({ ...vendor });
    }

  }

  // Method to handle delete with proper event emission
  deleteVendor(id: number, vendor: any): void {

    this.sparesService.deleteVendor(id, vendor).subscribe({
      next: () => {

        this.vendorStockDataArray = this.vendorStockDataArray.filter(v => v.ID !== id);
        this.vendorDataService.setVendorStockData(this.vendorStockDataArray);
      },
      error: (error) => {
        // console.error("Error deleting vendor:", error);
      },
    });
    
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
