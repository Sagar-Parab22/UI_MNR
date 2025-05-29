import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../../../../shared/service/base-api.service";
import { Observable } from "rxjs";
import { API_URLS } from "../../../../../../shared/constants/constants";
import { DamageReportingService } from "./damage-reporting.service";

@Injectable({
    providedIn: "root",
})
export class EstiamtionListService {
    LocationCodeList: any[] = [];

    baseApiService = inject(BaseApiService);
    constructor(
        private damageReportingService: DamageReportingService
    ) { }


    getLocationCode() {
        let siteID: number = 4;
        let LocationCode: string = "";
        this.damageReportingService
            .getLocationCode(siteID, LocationCode).subscribe({
                next: (data: any) => {
                    this.LocationCodeList = data;
                },
            });
    }

}
