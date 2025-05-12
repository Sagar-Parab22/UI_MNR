import { Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstimateCreationListService {

  UserID = '4'
  SiteID = '4'
    
  constructor(private baseApiService: BaseApiService) { }

  getEstimationList() : Observable<any> {
    debugger;
    return this.baseApiService.getWithHeaders(API_URLS.EST_CREATE.ESTIMATION_LIST,{SiteID: this.SiteID});
  }

}
