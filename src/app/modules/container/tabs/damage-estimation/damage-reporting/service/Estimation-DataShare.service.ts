import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { SharedDataType } from '../damage-reporting.interface';

@Injectable({ providedIn: 'root' })
export class SharedService {
  private dataSource = new BehaviorSubject<SharedDataType | null>(null);
  sharedData$ = this.dataSource.asObservable();

  public setData(data: SharedDataType) {
    this.dataSource.next(data);
  }
}
