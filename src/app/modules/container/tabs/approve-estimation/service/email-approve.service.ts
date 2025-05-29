import { Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../shared/service/base-api.service";
import { ActivatedRoute } from "@angular/router";
import { API_URLS } from "../../../../../shared/constants/constants";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class EmailApproveService {

    constructor(
        private baseApiService: BaseApiService,
        private route: ActivatedRoute,
    ){}


    getRepairSetItemDetails(headersObj: {
        [key: string]: string;
      }): Observable<any> {
        return this.baseApiService.getWithHeaders(
          API_URLS.ESTIMATION_APPROVAL.EmailApproval_DATA,
          headersObj
        );
      }
}
