import { Injectable } from '@angular/core';
import { CombinedData, InventoryData, VendorData } from '../models/inventoryData/inventory.interface';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

  private inventoryDataSource = new BehaviorSubject<InventoryData>({} as InventoryData);
  currentInventoryData = this.inventoryDataSource.asObservable();

  private vendorsDataSource = new BehaviorSubject<VendorData[]>([]);
  currentVendorsData = this.vendorsDataSource.asObservable();

  private apiUrl = 'YOUR_API_ENDPOINT'; // Replace with your actual API endpoint

  constructor(private http: HttpClient) {}


    setInventoryData(data: InventoryData): void {
    this.inventoryDataSource.next(data);
  }

  setVendorsData(data: VendorData[]): void {
    this.vendorsDataSource.next(data);
  }

  sendInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.post<CombinedData>(`${this.apiUrl}/inventory`, data);
  }

  getInventoryData(): Observable<CombinedData> {
    return this.http.get<CombinedData>(`${this.apiUrl}/inventory`);
  }

  updateVendorsData(vendors: VendorData[]): Observable<VendorData[]> {
    return this.http.put<VendorData[]>(`${this.apiUrl}/vendors`, vendors);
  }
}
