import { Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';
import { Observable } from 'rxjs';
import { EstimateTransactionDto } from '../models/estimation-creation/estimation_creation.interface';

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

  getManufactuerYears() : Observable<any> {
    return this.baseApiService.get(API_URLS.EST_CREATE.MANUFACTURER_YEARS);
  }

  getISOSizeType() : Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.ISO_SIZE_TYPE,{SiteID: '37',OpsSzType: ''});
  }

  getISOSizeTypeByDepotSize(depotSize: string): Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.ISO_SIZE_LIST, { SiteID: '37', OpsSzType: depotSize });
  }

  saveContainer(mnrTransaction: EstimateTransactionDto): Observable<any> {
    return this.baseApiService.post(API_URLS.EST_CREATE.SAVE_CONTAINER, mnrTransaction);
  }

  getEstimateType() : Observable<any> {
    return this.baseApiService.get(API_URLS.EST_CREATE.ESTIMATE_TYPE);
  }
}
