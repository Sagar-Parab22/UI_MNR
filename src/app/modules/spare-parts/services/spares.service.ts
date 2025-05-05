import { inject, Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { Debit, DebitResponse } from '../models/debit/debit.interface';
import { Observable } from 'rxjs';
import { API_URLS } from '../../../shared/constants/constants';
import { Credit, CreditResponse } from '../models/credit/credit.interface';

@Injectable({
  providedIn: 'root',
})
export class SparesService {

  parts: any[];

  baseApiService = inject(BaseApiService);
  constructor() {}

  addDebit(debitBody: Debit): Observable<DebitResponse> {
    return this.baseApiService.post(
      API_URLS.INV_MAP.SPARE_PARTS_MAP,
      debitBody
    );
  }

  viewDebit(): Observable<DebitResponse[]> {
    return this.baseApiService.get('http://localhost:3000/debitData');
  }

  addCredit(creditBody: Credit): Observable<CreditResponse> {
    return this.baseApiService.post(
      API_URLS.INV_MAP.SPARE_PARTS_MAP,
      creditBody
    );
  }

  viewCredit(): Observable<CreditResponse[]> {
    return this.baseApiService.get('http://localhost:3000/creditData');
  }

    //////////////////////// Spare Parts inventory //////////

    getSpareParts() {
      this.baseApiService.get(API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY).subscribe(
        (response: any) => {
          this.parts = response
        });
      }
}
