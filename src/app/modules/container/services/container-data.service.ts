import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContainerDataService {

  private dataSource = new BehaviorSubject<any>(null);
  containerDataID$ = this.dataSource.asObservable();

  constructor() { }

  sendContainerID(data: any): void {
    this.dataSource.next(data);
  }
}
