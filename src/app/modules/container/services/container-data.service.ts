import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';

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
