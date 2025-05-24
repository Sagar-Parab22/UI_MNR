import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class JobOrderService {
  private data = new BehaviorSubject<any[]>([]);
  data$ = this.data.asObservable();

  setData(data: any) {
    this.data.next(data);
  }

  addIndex(index: number) {
    const current = this.data.value;
    if (!current.includes(index)) {
      this.data.next([...current, index]);
    }
  }

  removeIndex(index: number) {
    const current = this.data.value.filter((i) => i !== index);
    this.data.next(current);
  }

  removeDataByIndex(indexToRemove: number) {
    const currentData = this.data.getValue();
    const filteredData = currentData.filter(
      (item) => item.index !== indexToRemove
    );
    this.data.next(filteredData);
  }
}
