import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { Debit, DebitResponse } from "../models/debit/debit.interface";
import { Observable, of } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { Credit, CreditResponse } from "../models/credit/credit.interface";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import {
  CombinedData,
  InventoryData,
} from "../models/inventoryData/inventory.interface";
import { SparePartInventoryResponse } from "../../masters/models/spare-parts-Inventory/sparepart-inventory.interface";
import {
  NewInventoryData,
  NewInventoryDataResponse,
} from "../models/newMapping/newMapping.interface";
import { VendorFormItem } from "../models/vendor/vendor.interface";
import { UserUtil } from "../../../shared/utils/userDetails.utils";

@Injectable({
  providedIn: "root",
})
export class SparesService {
  parts: any[];
  sparepartsFiles: any[];
  debitList: any[];
  creditList: any[];

  baseApiService = inject(BaseApiService);
  constructor(private http: HttpClient) {}
  private storageKey = "employees";

  getCreditList(): Observable<any[]> {
    const headers = { ID: "-1" };
    return this.http.get<any[]>(API_URLS.INVENTORY_CREDIT.CREDIT_LIST, {
      headers,
    });
  }

  getDebitList(): Observable<any[]> {
    const headers = { ID: "-1" };
    return this.http.get<any[]>(API_URLS.INVENTORY_CREDIT.DEBIT_LIST, {
      headers,
    });
  }

  // updateCredit(creditBody: Credit): Observable<CreditResponse> {
  //   return this.baseApiService.put(
  //     API_URLS.INVENTORY_CREDIT.CREDIT_DEBIT_UPDATE,
  //     creditBody
  //   );
  // }

  updateCredit(body: Credit): Observable<CreditResponse> {
    return this.baseApiService.put<typeof body, CreditResponse>(
      API_URLS.INVENTORY_CREDIT.CREDIT_DEBIT_UPDATE,
      body
    );
  }

  updateDedit(body: Debit): Observable<DebitResponse> {
    return this.baseApiService.put<typeof body, CreditResponse>(
      API_URLS.INVENTORY_CREDIT.CREDIT_DEBIT_UPDATE,
      body
    );
  }

  //////////////////////// Spare Parts inventory //////////

  getSpareParts(): Observable<any[]> {
    return this.baseApiService.get(
      API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY
    );
  }

  getById(methodName: any, id: any) {
    this.baseApiService
      .getWithQuery(API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY, id)
      .subscribe((response: any) => {
        let test = response;
      });
  }

  // getPartById(id: number): Observable<any> {
  //   return this.baseApiService.get(`${API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY}/?ID=${id}`);
  // }

  getPartById(id: string | number): Observable<any> {
    const headersObj = {
      id: id.toString(),
    };
    return this.baseApiService.getWithHeaders(
      API_URLS.SPAREPARTS_INVENTORY.VIEWSTCOKINVENTORY,
      headersObj
    );
  }

  sendInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.post<CombinedData>(
      `${API_URLS.SPAREPARTS_INVENTORY.ADDSTCOKINVENTORY}`,
      data
    );
  }

  updateInventoryData(data: CombinedData): Observable<CombinedData> {
    return this.http.put<CombinedData>(
      `${API_URLS.SPAREPARTS_INVENTORY.GETSTCOKINVENTORY}/${data.ID}`,
      data
    );
  }

  //////////////////////// Spare Parts inventory Files //////////

  getSparePartsFiles() {
    this.baseApiService
      .get(API_URLS.SPAREPARTS_INVENTORY_FILES.GETSTCOKINVENTORYFILE)
      .subscribe((response: any) => {
        this.debitList = response;
      });
  }

  getInventoryDataById(id: string): Observable<any> {
    return this.http.get<any>(`${API_URLS.SPAREPARTS_INVENTORY}/${id}`);
  }

  uploadInventory(formData: FormData) {
    return this.http.post(
      `${API_URLS.SPAREPARTS_INVENTORY_FILES.UPLOAD_INVENTORY}`,
      formData
    );
  }

  uploadSparePart(id: string | number, isApproval: boolean = true) {
    const headers = new HttpHeaders({
      ID: id.toString(),
      IsApproval: isApproval.toString(),
    });
    return this.http.get("spare-part/upload", { headers });
  }

  downloadInventory(): Observable<any> {
    return this.http.get(
      API_URLS.SPAREPARTS_INVENTORY_FILES.DOWNLOAD_INVENTORY,
      {
        responseType: "blob",
      }
    );
  }

  downloadTemplate(): Observable<any> {
    return this.http.get(
      API_URLS.SPAREPARTS_INVENTORY_FILES.DOWNLOAD_TEMPLATE,
      {
        responseType: "blob",
      }
    );
  }

  uploadStock(formData: FormData) {
    return this.http.post(
      `${API_URLS.INVENTORY_MAPPING.STOCK_UPLOAD}`,
      formData
    );
  }

  getInventoryList(): Observable<any[]> {
    const headers = { ID: "0", IsApproval: "false" };
    return this.http.get<any[]>(
      API_URLS.SPAREPARTS_INVENTORY_FILES.VIEWINVENTORY,
      { headers }
    );
  }
  getInventoryLists(): Observable<any[]> {
    const headers = { ID: "0", IsApproval: "true" };
    return this.http.get<any[]>(
      API_URLS.SPAREPARTS_INVENTORY_FILES.VIEWINVENTORY,
      { headers }
    );
  }
  getInventoryListById(id: string | number, isApproval: boolean = false): Observable<any> {
    const headersObj = {
      ID: id.toString(),
      IsApproval: isApproval.toString(),
    };
    return this.baseApiService.getWithHeaders(
      API_URLS.SPAREPARTS_INVENTORY_FILES.VIEWINVENTORY,
      headersObj
    );
  }
  getStock(StockId: any): Observable<any> {
    const headersObj = {
      StockId: StockId.toString(),
    };
    return this.baseApiService.getWithHeaders(
      API_URLS.SPAREPARTS_INVENTORY_FILES.STOCK_DETAIL,
      headersObj
    );
  }
  getSiteList(): Observable<any[]> {
    const headers = { SiteID: "4" };
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.SITE_LIST, {
      headers,
    });
  }
  getInventory(): Observable<any[]> {
    const headers = { SiteID: "4" };
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.STOCK_LIST, {
      headers,
    });
  }
  getPartNoDetails(PartNo: string): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    if (PartNo !== undefined && PartNo !== null) {
      headersObj["PartNo"] = PartNo;
    }
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.INVENTORY_MAPPING.PART_NO_DETAILS,
      headersObj
    );
  }

  getOperatorList(): Observable<any[]> {
    const headers = { SiteID: "4" };
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.OPERATOR_LIST, {
      headers,
    });
  }

  getPartCodeList(operatorId: string): Observable<any[]> {
    const headers = { SiteID: "4", OperatorId: operatorId };
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.PART_CODE_LIST, {
      headers,
    });
  }

  getGasTypeList(): Observable<any[]> {
    const headers = { SiteID: "4", OperatorId: "1" };
    return this.http.get<any[]>(API_URLS.INVENTORY_MAPPING.GAS_TYPE_LIST, {
      headers,
    });
  }

  viewComponentById(
    id?: string | number
  ): Observable<SparePartInventoryResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["ComponentIdEncode"] = encodedId;
    }

    return this.baseApiService.getWithHeaders<SparePartInventoryResponse[]>(
      API_URLS.COMPO_CODE.VIEW_COMPONENTS,
      headersObj
    );
  }

  viewinventoryById(
    id?: string | number
  ): Observable<SparePartInventoryResponse[]> {
    const headersObj: { [key: string]: string } = {};

    if (id !== undefined && id !== null) {
      headersObj["ID"] = id.toString();
    }

    return this.baseApiService.getWithHeaders<SparePartInventoryResponse[]>(
      API_URLS.SPAREPARTS_INVENTORY.VIEWSTCOKINVENTORY,
      headersObj
    );
  }

  getInventoryMappingList(): Observable<any[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.INVENTORY_MAPPING.INVENTORY_MAPPING,
      {
        ID: "24",
      }
    );
  }

  getChildMappings(
    StockPartCode: string,
    OperatorId: number,
    SiteId: number
  ): Observable<any[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.INVENTORY_MAPPING.LIST_STOCK_INVENTORY,
      {
        PartNo: StockPartCode,
        OperatorId: OperatorId.toString(),
        SiteId: SiteId.toString(),
      }
    );
  }

  addInventoryMapping(
    body: NewInventoryData
  ): Observable<NewInventoryDataResponse> {
    return this.baseApiService.post<typeof body, NewInventoryDataResponse>(
      API_URLS.INVENTORY_MAPPING.UPDATE_STOCK_UPLOAD,
      body
    );
  }

  getNewInventoryMappingList(id: any): Observable<any[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.INVENTORY_MAPPING.VIEW_INVENTORY_MAPPING,
      {
        ID: id,
        SiteID: "4",
      }
    );
  }

  getCurrencyList(): Observable<any[]> {
    const headers = { CurrencyID: "0" };
    return this.http.get<any[]>(API_URLS.CURRENCY.CURRENCY, { headers });
  }

  inventoryStatusUpdate(body: any): Observable<any> {
    const userID = UserUtil.getUserDetailID();
    const headers = new HttpHeaders({
      'UserID': userID?.toString() || '0'
    });
    
    return this.baseApiService.posts(
      API_URLS.SPAREPARTS_INVENTORY_FILES.UPLOAD_CHANGE_INVENTORY,
      body,
      { headers }
    );
  }

  deleteStockInventory(id?: string | number): Observable<any> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      // const encodedId = btoa(id.toString());
      headersObj["ID"] = id.toString();
    }
    return this.baseApiService.deleteWithHeaders<any[]>(
      API_URLS.INVENTORY_MAPPING.DELETE_STOCK_INVENTORY,
      headersObj
    );
  }

  /////////////// vendor ///////////////

  getVendorsList(id: any) {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      headersObj["stockInventoryId"] = id;
    }
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.SPAREPARTS_INVENTORY.GETVENDORLIST,
      headersObj
    );
  }

  addVendor(vendor: CombinedData): Observable<CombinedData> {
    return this.baseApiService.post<CombinedData, CombinedData>(
      API_URLS.SPAREPARTS_INVENTORY.ADDEDITVENDORS,
      vendor
    );
  }

  addParts(parts: InventoryData, userID: number): Observable<InventoryData> {
    // return this.baseApiService.post<InventoryData, InventoryData>(
    //   API_URLS.SPAREPARTS_INVENTORY.ADDEDITPARTS,
    //   parts
    // );
    const headers = new HttpHeaders({
      userId: userID, // Set the userId header expected by backend
    });

    return this.baseApiService.posts<InventoryData>(
      API_URLS.SPAREPARTS_INVENTORY.ADDEDITPARTS,
      parts,
      { headers }
    );
  }

  getVendors(): Observable<VendorFormItem[]> {
    return of(JSON.parse(localStorage.getItem(this.storageKey) || "[]"));
  }

  // addVendor(vendor: VendorFormItem): Observable<VendorFormItem> {
  //   const vendors = JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  //   vendor.ID = vendors.length > 0 ? vendors[vendors.length - 1].id + 1 : 1;
  //   vendors.push(vendor);
  //   localStorage.setItem(this.storageKey, JSON.stringify(vendors));
  //   return of(vendor);

  // }

  updateVendor(updatedVendor: VendorFormItem): Observable<VendorFormItem> {
    const vendors = JSON.parse(localStorage.getItem(this.storageKey) || "[]");
    const index = vendors.findIndex(
      (vendor: VendorFormItem) => vendor.ID === updatedVendor.ID
    );
    if (index !== -1) {
      vendors[index] = updatedVendor;
      localStorage.setItem(this.storageKey, JSON.stringify(vendors));
    }
    return of(updatedVendor);
  }

  deleteVendor(id: number, vendor: any): Observable<void> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      // const encodedId = btoa(id.toString());
      headersObj["ID"] = id.toString();
    }
    return this.baseApiService.post(
      API_URLS.SPAREPARTS_INVENTORY.DELETEVENDORS,
      vendor
    );
  }

  /////////////// vendor ///////////////

  //-------------- EDIT & Delete ----------------

  editSpareParts(id: number) {
    const headers = { ID: id.toString() };
    return this.http.put(
      API_URLS.INVENTORY_MAPPING.EDIT_SPAREPART_MAPPING,
      null,
      { headers }
    );
  }

  deleteInventoryMapping(id: number): Observable<any> {
    const headers = { ID: id.toString() };
    return this.http.delete(
      API_URLS.INVENTORY_MAPPING.DELETE_INVENTORY_MAPPING,
      { headers }
    );
  }
}
