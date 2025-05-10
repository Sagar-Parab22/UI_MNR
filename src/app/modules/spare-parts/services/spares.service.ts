import { inject, Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { Debit, DebitResponse } from '../models/debit/debit.interface';
import { Observable } from 'rxjs';
import { API_URLS } from '../../../shared/constants/constants';
import { Credit, CreditResponse } from '../models/credit/credit.interface';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { CombinedData } from '../models/inventoryData/inventory.interface';
import { SparePartInventoryResponse } from '../../masters/models/spare-parts-Inventory/sparepart-inventory.interface';


@Injectable({
  providedIn: 'root',
})
export class SparesService {

  parts: any[];
  sparepartsFiles : any [];
  debitList: any [];
  creditList: any [];


  baseApiService = inject(BaseApiService);
  constructor(private http: HttpClient) {}

  getCredit(): Observable<CreditResponse[]> {
    // let headersObj: { [key: string]: string } = {
    //   'ID': '-1' 
    // };

    let headersObj: { [key: string]: string } = {};
  headersObj["ID"] = "-1";
  
    return this.baseApiService.getWithHeaders<CreditResponse[]>(
      API_URLS.INVENTORY_CREDIT.CREDIT_LIST,
      headersObj
    );
  }


  
  getCredit1(): Observable<CreditResponse[]> {
      return this.baseApiService.getWithHeaders(API_URLS.INVENTORY_CREDIT.CREDIT_LIST,  {
        ID: '-1'
      }
      // },id);  
    );
    }
    getDebit() {
      this.baseApiService.get(`${API_URLS.INVENTORY_CREDIT.DEBIT_LIST}/ID=-1`).subscribe(
        (response: any) => {
          this.debitList = response
        });
    }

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

  getSpareParts(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY);
  }

  getById(methodName: any, id: any) {
    this.baseApiService.getWithQuery(API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY, id).subscribe(
      (response: any) => {
        let test = response
      });
  }

  getPartById(id: number): Observable<any> {
    return this.baseApiService.get(`${API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY}/?ID=${id}`);
  }

  sendInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.post<CombinedData>(`${API_URLS.SPAREPARTS_INVENTORY.ADDSTCOKINVENTORY}`, data);
  }

  updateInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.put<CombinedData>(`${API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY}/${data.ID}`, data);
  }

  //////////////////////// Spare Parts inventory Files //////////

  getSparePartsFiles() {
    this.baseApiService.get(API_URLS.SPAREPARTS_INVENTORY_FILES.GETSTCOKINVENTORYFILE).subscribe(
      (response: any) => {
        this.debitList = response
      });
  }

  getInventoryDataById(id: string): Observable<any> {
    return this.http.get<any>(`${API_URLS.SPAREPARTS_INVENTORY}/${id}`);
  }

  getCreditList(): Observable<any[]> {
    const headers = { 'ID': '-1' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_CREDIT.CREDIT_LIST, { headers });
  }
  
  getDebitList(): Observable<any[]> {
    const headers = { 'ID': '-1' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_CREDIT.DEBIT_LIST, { headers });
  }

  uploadInventory(formData: FormData) {
    return this.http.post(`${API_URLS.SPAREPARTS_INVENTORY_FILES.UPLOADINVENTORY}`, formData);
  }

  getInventoryList(): Observable<any[]> {
    const headers = { 'ID': '0', 'IsApproval': 'true'}; 
    return this.http.get<any[]>(API_URLS.SPAREPARTS_INVENTORY_FILES.VIEWINVENTORY, { headers });
  }
  getInventoryLists(): Observable<any[]> {
    const headers = { 'ID': '0', 'IsApproval': 'true'}; 
    return this.http.get<any[]>(API_URLS.SPAREPARTS_INVENTORY_FILES.VIEWINVENTORY, { headers });
  }
  getSiteList(): Observable<any[]> {
    const headers = { 'SiteID': '4' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.SITE_LIST, { headers });
  }

  getOperatorList(): Observable<any[]> {
    const headers = { 'SiteID': '4' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.OPERATOR_LIST, { headers });
  } 

  getPartCodeList(): Observable<any[]> {
    const headers = { 'SiteID': '4', 'OperatorId': '1' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.PART_CODE_LIST, { headers });
  }

  getGasTypeList(): Observable<any[]> {
    const headers = { 'SiteID': '4', 'OperatorId': '1' }; 
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.GAS_TYPE_LIST, { headers });
  }

  viewComponentById(id?: string | number): Observable<SparePartInventoryResponse[]> {
    
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj['ComponentIdEncode'] = encodedId;
    }
  
    return this.baseApiService.getWithHeaders<SparePartInventoryResponse[]>(
      API_URLS.COMPO_CODE.VIEW_COMPONENTS,
      headersObj
    );
  }

}
