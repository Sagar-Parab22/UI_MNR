import { inject, Injectable } from "@angular/core";
import {
  CombinedData,
  InventoryData,
  StockInventory,
  VendorData,
} from "../models/inventoryData/inventory.interface";
import { VendorFormItem } from "../models/vendor/vendor.interface";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, Observable } from "rxjs";
import { environment } from "../../../../environment/environment";
import { ComponentResponse } from "../../masters/models/component-code/list-component.interface";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { API_URLS } from "../../../shared/constants/constants";

@Injectable({
  providedIn: "root",
})
export class InventoryService {
  private apiUrl = environment.apiBaseUrl;
  private http = inject(HttpClient);

  private inventoryDataSource = new BehaviorSubject<InventoryData>(
    {} as InventoryData
  );
  currentInventoryData = this.inventoryDataSource.asObservable();

  private vendorsDataSource = new BehaviorSubject<VendorData[]>([]);
  currentVendorsData = this.vendorsDataSource.asObservable();

  constructor(private baseApiService: BaseApiService) {}

  getVendors(): Observable<VendorData[]> {
    return this.http.get<VendorData[]>(`${this.apiUrl}/spare-parts/vendors`);
  }

  setInventoryData(data: InventoryData): void {
    this.inventoryDataSource.next(data);
  }

  setVendorsData(data: VendorData[]): void {
    this.vendorsDataSource.next(data);
  }

  sendInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.post<CombinedData>(
      `${this.apiUrl}/spare-parts/inventory`,
      data
    );
  }

  getInventoryData(): Observable<CombinedData> {
    return this.http.get<CombinedData>(`${this.apiUrl}/spare-parts/inventory`);
  }

  updateInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.put<CombinedData>(
      `${this.apiUrl}/spare-parts/inventory/${data.ID}`,
      data
    );
  }

  deleteInventoryData(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/spare-parts/inventory/${id}`);
  }

  // Helper method to combine inventory and vendor data
  combineInventoryAndVendorData(
    inventory: InventoryData,
    vendors: VendorData[]
  ): CombinedData {
    const stockInventories: StockInventory[] = vendors.map((vendor) => ({
      ID: vendor.ID || 0,
      CurrencyID: vendor.CurrencyID,
      OpeningQuantity: vendor.OpeningQuantity,
      StockInQuantity: vendor.StockInQuantity,
      Price: vendor.Price,
      Vendor: vendor.Vendor,
      ManufacturerName: vendor.ManufacturerName,
      ManufacturerPartNo: vendor.ManufacturerPartNo,
      MaxQuantity: vendor.MaxQuantity,
      CedexCode: vendor.CedexCode,
      PartDescription: vendor.PartDescription,
      PartNo: vendor.PartNo,
      AvailableQuantity: vendor.AvailableQuantity,
      ClosingQuantity: vendor.ClosingQuantity,
    }));

    return {
      ID: 0,
      PartNo: inventory.PartNo,
      PartDescription: inventory.PartDescription,
      CedexCode: inventory.CedexCode,
      GasType: inventory.GasType,
      Unit: "",
      Category: "",
      SubCategory: "",
      Location: "",
      Status: "",
      IsConsumable: inventory.IsConsumable,
      IsRefrigerant: inventory.IsRefrigerant,
      SiteID: 4,
      OpeningQuantity: inventory.MaxQuantity,
      MaxQuantity: inventory.MaxQuantity,
      Currency: null,
      BuyingPrice: 0,
      mnrtSparePartStockInventories: stockInventories,
      DeleteID: [],
    };
  }
}
