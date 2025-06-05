import { Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../shared/service/base-api.service";
import { ActivatedRoute } from "@angular/router";
import { API_URLS } from "../../../../../shared/constants/constants";
import { Observable } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class EmailApproveService {
    constructor(
        private baseApiService: BaseApiService,
        private route: ActivatedRoute,
        private http: HttpClient
    ){}

    getRepairSetItemDetails(headersObj: {
        [key: string]: string;
      }): Observable<any> {
        return this.baseApiService.getWithHeaders(
          API_URLS.ESTIMATION_APPROVAL.EmailApproval_DATA,
          headersObj
        );
      }

      sendEmailApproval(
        emailBody: string,
        headersObj: any
      ): Observable<any> {
        const httpOptions = {
          headers: new HttpHeaders({
            // 'Content-Type': 'application/octet-stream',
            'EstimationId': headersObj.EstimationId.toString(),
            'SiteID': headersObj.SiteID.toString(),
            'emailto': headersObj.emailto,
            'emailsubject': headersObj.emailsubject
          })
          
        };

        const requestBody = {
           emailBody
        };
        // return this.http.post(API_URLS.ESTIMATION_APPROVAL.EmailApproval,JSON.stringify( JSON.stringify({emailBody})), httpOptions );
        return this.http.post(API_URLS.ESTIMATION_APPROVAL.EmailApproval,  { EmailBody: emailBody }, httpOptions );
      }
}
