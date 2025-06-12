import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { VendorFormItem } from '../models/vendor/vendor.interface';

@Injectable({
  providedIn: 'root'
})
export class VendorDataService {

  constructor() { }

  private vendorStockSubject = new BehaviorSubject<VendorFormItem[]>([]);
  vendorStock$ = this.vendorStockSubject.asObservable();

  // Call this to update the data
  setVendorStockData(data: VendorFormItem[]): void {
    this.vendorStockSubject.next(data);
  }

  // Optional: clear data
  clearVendorStockData(): void {
    this.vendorStockSubject.next([]);
  }
}
