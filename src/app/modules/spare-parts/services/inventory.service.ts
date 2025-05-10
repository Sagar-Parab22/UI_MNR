import { inject, Injectable } from '@angular/core';
import { CombinedData, InventoryData, StockInventory, VendorData } from '../models/inventoryData/inventory.interface';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environment/environment';
import { SparePartInventoryResponse } from '../../masters/models/spare-parts-Inventory/sparepart-inventory.interface';
import { ComponentResponse } from '../../masters/models/component-code/list-component.interface';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {
  private apiUrl = environment.apiBaseUrl;
  baseApiService = inject(BaseApiService);


  private inventoryDataSource = new BehaviorSubject<InventoryData>({} as InventoryData);
  currentInventoryData = this.inventoryDataSource.asObservable();

  private vendorsDataSource = new BehaviorSubject<VendorData[]>([]);
  currentVendorsData = this.vendorsDataSource.asObservable();

  constructor(private http: HttpClient) {}

  setInventoryData(data: InventoryData): void {
    this.inventoryDataSource.next(data);
  }

  setVendorsData(data: VendorData[]): void {
    this.vendorsDataSource.next(data);
  }

  sendInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.post<CombinedData>(`${this.apiUrl}/spare-parts/inventory`, data);
  }

  getInventoryData(): Observable<CombinedData> {
    return this.http.get<CombinedData>(`${this.apiUrl}/spare-parts/inventory`);
  }

  updateInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.put<CombinedData>(`${this.apiUrl}/spare-parts/inventory/${data.ID}`, data);
  }

  deleteInventoryData(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/spare-parts/inventory/${id}`);
  }

  // Helper method to combine inventory and vendor data
  combineInventoryAndVendorData(inventory: InventoryData, vendors: VendorData[]): CombinedData {
    const stockInventories: StockInventory[] = vendors.map(vendor => ({
      ID: 0,
      CurrencyID: vendor.CurrencyID || 1,
      OpeningQuantity: vendor.OpeningQuantity || 0,
      StockInQuantity: vendor.StockInQuantity || 0,
      StockOutQuantity: 0,
      CurrentStock: vendor.OpeningQuantity || 0,
      Price: vendor.Price || 0,
      Vendor: vendor.Vendor,
      ManufacturerName: vendor.ManufacturerName,
      ManufacturerPartNo: vendor.ManufacturerPartNo,
      MaxQuantity: vendor.MaxQuantity || 0,
      CedexCode: inventory.CedexCode,
      PartDescription: inventory.PartDescription,
      PartNo: inventory.PartNo,
      AvailableQuantity: vendor.OpeningQuantity || 0,
      ClosingQuantity: vendor.OpeningQuantity || 0
    }));

    return {
      ID: 0,
      PartNo: inventory.PartNo,
      PartDescription: inventory.PartDescription,
      CedexCode: inventory.CedexCode,
      GasType: inventory.GasType,
      Unit: '',
      Category: '',
      SubCategory: '',
      Location: '',
      Status: '',
      IsConsumable: inventory.IsConsumable,
      IsRefrigerant: inventory.IsRefrigerant,
      SiteID: 4,
      mnrtSparePartStockInventories: stockInventories,
      DeleteID: []
    };
  }

  viewComponentById(id?: string | number): Observable<SparePartInventoryResponse[]> {
    
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj['ComponentIdEncode'] = encodedId;
    }
  
    return this.baseApiService.getWithHeaders<SparePartInventoryResponse[]>(
      API_URLS.COMPO_CODE.VIEW_COMPONENTS,
      headersObj
    );
  }
}
