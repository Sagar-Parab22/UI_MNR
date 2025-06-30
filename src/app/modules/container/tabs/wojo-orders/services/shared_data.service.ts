import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class JobOrderService {
  private data = new BehaviorSubject<any[]>([]);
  data$ = this.data.asObservable();

  private fullDataSubject = new BehaviorSubject<any[]>([]);
  fullData$ = this.fullDataSubject.asObservable();

  setData(data: any) {
    const currentData = this.data.getValue();
    const existingIndex = currentData.findIndex(
      (item) => item.index === data.index
    );

    if (existingIndex !== -1) {
      currentData[existingIndex] = data;
    } else {
      currentData.push(data);
    }

    this.data.next([...currentData]);
  }

  removeDataByIndex(indexToRemove: number) {
    const currentData = this.data.getValue();
    const filteredData = currentData.filter(
      (item) => +item.index !== +indexToRemove
    );
    this.data.next(filteredData);
  }

  setFullData(data: any[]) {
    this.fullDataSubject.next(data);
  }
}
