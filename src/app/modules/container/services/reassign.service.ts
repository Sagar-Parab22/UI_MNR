import { HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
 
@Injectable({
  providedIn: "root",
})
export class ReassignService {
  constructor(private baseApiService: BaseApiService) {}

  getStaffDetails(siteID: number): Observable<any> {
    const headers = new HttpHeaders({
      SiteID: siteID.toString(),
    });
 
    return this.baseApiService.getHeaders(
      API_URLS.WORKJOBORDER.GET_STAFFDETAILS,
      {
        headers,
      }
    );
  }
 
  getDamageData(): Observable<any> {
    return this.baseApiService.get(API_URLS.WORKJOBORDER.GET_STAFFDETAILS);
  }
 
  data() {}
}