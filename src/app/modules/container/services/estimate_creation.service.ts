import { Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstimateCreationService {

  UserID = '4'
  SiteID = '4'
    
  constructor(private baseApiService: BaseApiService) { }

  getConditionCode() : Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.CONDITION_CODE,{SiteID: this.SiteID});
  }

  getQualityCode() : Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.QUALITY_CODE,{SiteID: this.SiteID});
  }

  getOperationCode() : Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.OPERATOR_CODE,{SiteID: this.SiteID});
  }

  getISOContainerSize() : Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.ISO_SIZE_TYPES,{SiteID: this.SiteID});
  }
}
