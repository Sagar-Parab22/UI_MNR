import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import {
  PartCodeSharedType,
  SharedDataType,
} from "../damage-reporting.interface";

@Injectable({ providedIn: "root" })
export class SharedService {
  private dataSource = new BehaviorSubject<SharedDataType | null>(null);
  sharedData$ = this.dataSource.asObservable();

  public setData(data: SharedDataType) {
    this.dataSource.next(data);
  }
}

@Injectable({ providedIn: "root" })
export class PartCodeService {
  private dataSource = new BehaviorSubject<PartCodeSharedType | null>(null);
  sharedData$ = this.dataSource.asObservable();

   public async setData(data: PartCodeSharedType) : Promise<void> {
    this.dataSource.next(data);
  }
}
