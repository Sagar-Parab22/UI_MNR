import { HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URLS } from '../../../shared/constants/constants';
import { BaseApiService } from '../../../shared/service/base-api.service';

@Injectable({
  providedIn: 'root'
})
export class ContainerService {

  constructor(private baseApiService: BaseApiService) { }

  getIsoSizeType(): Observable<any[]> {
    const headers = new HttpHeaders({ 
      'SiteID': '4'
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_TYPE, { headers });
  }

  getIsoSizeList(estimateType: string): Observable<any[]> {
    const headers = new HttpHeaders({ 
      'SiteID': '4',
      'OpsSzType': estimateType
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.ISO_SIZE_LIST, { headers });
  }

  getQualityCode(): Observable<any[]> {
    const headers = new HttpHeaders({ 
      'SiteID': '4'
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.QUALITY_CODE, { headers });
  }

  getConditionCode(): Observable<any[]> {
    const headers = new HttpHeaders({ 
      'SiteID': '4'
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.CONDITION_CODE, { headers });
  }

  getManufacturerYears(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EST_CREATE.MANUFACTURER_YEARS);
  }

  getPendingEstimates(): Observable<any[]> {
    const headers = new HttpHeaders({ 
      'SiteID': '4'
    });
    return this.baseApiService.getHeaders(API_URLS.EST_CREATE.PENDING_ESTIMATES, { headers });
  }

  getEstimateType(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EST_CREATE.ESTIMATE_TYPE);
  }

  


}
