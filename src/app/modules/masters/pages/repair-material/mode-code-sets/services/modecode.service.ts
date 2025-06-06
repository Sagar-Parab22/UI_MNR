// src/app/services/data-sharing.service.ts
import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class DataSharingService {
  private dataSource = new BehaviorSubject<any>(null); // Initial value can be anything
  public dataListSource = new BehaviorSubject<any>(null); // Initial value can be anything

  currentData$ = this.dataSource.asObservable();

  updateData(data: any) {
    this.dataSource.next(data);
  }
  updateGridData(data: any) {
    this.dataListSource.next(data);
  }
  clearData() {
    this.dataSource.next(null); // or {} if you prefer an empty object
  }
}
