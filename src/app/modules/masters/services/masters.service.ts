import { inject, Injectable } from "@angular/core";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { Observable } from "rxjs";
import {
  GasTools,
  GasToolsResponse,
} from "../models/gas-tools/add-gastools.interface";
import { API_URLS } from "../../../shared/constants/constants";
import { LocationResponse } from "../models/location-code/list-location.interface";
import {
  Component,
  ComponentResponse,
} from "../models/component-code/list-component.interface";
import {
  Country,
  CountryResponse,
} from "../models/country-code/country.interface";
import { City, CityResponse } from "../models/city-code/city.interface";
import {
  Currency,
  CurrencyResponse,
} from "../models/currency/currency.interface";
import {
  Exchange,
  ExchangeResponse,
} from "../models/exchange-rate/exchangeRate.interface";
import { Edi, EdiResponse } from "../models/edi/edi.interface";
import {
  Contract,
  ContractResponse,
  HourContractUpdateRequest,
} from "../models/contract/list-contract.interface";
import {
  CodeCost,
  CodeCostResponse,
} from "../models/code-cost/codeCost.interface";
import { Staff, StaffResponse } from "../models/satff-list/staffList.interface";
import {
  ModeCodeSet,
  ModeCodeSetResponse,
  RepairSet,
} from "../models/mode-code-set/modeCodeSet.interface";
import { encodeBase64 } from "../../../shared/utils/base64.util";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import {
  ModeCodeDto,
  RepairMaterialDto,
  RepairSetDto,
} from "../models/mode-code-set/modeCodeRepairMaterial.interface";

@Injectable({
  providedIn: "root",
})
export class MastersService {
  countryList: any[] = [];
  componentMapList: any[] = [];
  repairItemList: any[] = [];
  componentIdsList: any[] = [];
  currencyList: any[] = [];
  currencyLists: any[] = [];
  activeCurrencies: any[] = [];
  operatorList: any[] = [];
  staffList: any[] = [];

  SiteID = "4";
  UserID = "4";

  viewDebit(): Observable<any> {
    throw new Error("Method not implemented.");
  }
  baseApiService = inject(BaseApiService);

  constructor(private http: HttpClient) {}

  addGasTools(objGasTools: GasTools): Observable<GasToolsResponse> {
    return this.baseApiService.post(API_URLS.GAS_TOOLS.GAS_TOOLS, objGasTools);
  }

  deleteGasTools(id?: string | number): Observable<GasToolsResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["GasToolID"] = encodedId;
    }
    return this.baseApiService.deleteWithHeaders<GasToolsResponse[]>(
      API_URLS.GAS_TOOLS.GAS_TOOLS,
      headersObj
    );
  }

  updateGasTools(gastoolBody: GasTools): Observable<GasToolsResponse> {
    return this.baseApiService.put(API_URLS.GAS_TOOLS.GAS_TOOLS, gastoolBody);
  }

  viewGasTools(): Observable<GasToolsResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.GAS_TOOLS.GAS_TOOLS, {
      gasToolId: "0",
    });
  }

  viewGasToolById(id?: string | number): Observable<GasToolsResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["gasToolIdEncode"] = encodedId;
    }

    return this.baseApiService.getWithHeaders<GasToolsResponse[]>(
      API_URLS.GAS_TOOLS.VIEW_GAS_TOOL,
      headersObj
    );
  }

  addCurrency(currencyBody: Currency): Observable<CurrencyResponse> {
    return this.baseApiService.post(API_URLS.CURRENCY.CURRENCY, currencyBody);
  }

  viewCurrency(): Observable<CurrencyResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.CURRENCY.CURRENCY, {
      CurrencyID: "0",
    });
  }

  getCurrencyList() {
    this.baseApiService
      .get(API_URLS.CURRENCY.CURRENCY)
      .subscribe((response: any) => {
        this.currencyList = response;
      });
  }

  getCurrencyLists() {
    this.baseApiService
      .getWithHeaders(API_URLS.CURRENCY.CURRENCY, {
        CurrencyID: "0",
      })
      .subscribe((response: any) => {
        this.currencyLists = response;

        this.activeCurrencies = this.currencyLists.filter(
          (currency) => currency.IsActive == true
        );
      });
  }

  deleteCurrency(id?: string | number): Observable<CurrencyResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["CurrencyID"] = encodedId;
    }
    return this.baseApiService.deleteWithHeaders<CurrencyResponse[]>(
      API_URLS.CURRENCY.CURRENCY,
      headersObj
    );
  }

  addCountry(countryBody: Country): Observable<CountryResponse> {
    return this.baseApiService.post(API_URLS.COUNTRY.COUNTRY, countryBody);
  }

  viewCountry(): Observable<CountryResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.COUNTRY.GET_COUNTRY, {
      CountryID: "0",
    });
  }

  getCountryList(): Observable<CountryResponse[]> {
    return this.baseApiService.get(API_URLS.COUNTRY.GET_COUNTRY);
  }

  getcountryList() {
    this.baseApiService
      .get(API_URLS.COUNTRY.GET_COUNTRY)
      .subscribe((response: any) => {
        this.countryList = response;
      });
  }

  deleteCountry(id?: string | number): Observable<CityResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["CountryID"] = encodedId;
    }
    return this.baseApiService.deleteWithHeaders<CityResponse[]>(
      API_URLS.COUNTRY.COUNTRY,
      headersObj
    );
  }

  addCity(cityBody: City): Observable<CityResponse> {
    return this.baseApiService.put(API_URLS.CITY.CITY, cityBody);
  }

  viewCity(): Observable<CityResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.CITY.CITY, {
      ID: "0",
    });
  }

  getCityList(): Observable<CityResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.CITY.GET_CITY, {
      ID: "0",
    });
  }

  deleteCity(id?: string | number): Observable<CityResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["CityID"] = encodedId;
    }
    return this.baseApiService.deleteWithHeaders<CityResponse[]>(
      API_URLS.CITY.CITY,
      headersObj
    );
  }

  addLocation(locationBody: Location): Observable<LocationResponse> {
    const headers = new HttpHeaders({
      SiteID: this.SiteID,
      UserID: this.UserID,
    });
    return this.baseApiService.posts(API_URLS.LOC_CODE.LOCATION, locationBody, {
      headers,
    });
  }

  updateLocation(locationBody: Location): Observable<LocationResponse> {
    const headers = new HttpHeaders({
      SiteID: this.SiteID,
      UserID: this.UserID,
    });
    return this.baseApiService.posts(API_URLS.LOC_CODE.LOCATION, locationBody, {
      headers,
    });
  }

  getMapList() {
    this.baseApiService
      .getWithHeaders(API_URLS.LOC_CODE.COMPONENT_CODES, {
        SiteID: "4",
      })
      .subscribe((response: any) => {
        this.componentMapList = response;
      });
  }

  getRepairItemList() {
    this.baseApiService
      .getWithHeaders(API_URLS.LOC_CODE.REPAIR_CODDES, {
        SiteID: "4",
      })
      .subscribe((response: any) => {
        this.repairItemList = response;
      });
  }

  getcomponentList() {
    this.baseApiService
      .get(API_URLS.LOC_CODE.COMPONENT_CODES)
      .subscribe((response: any) => {
        this.componentIdsList = response;
      });
  }

  getLocation(): Observable<LocationResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.LOC_CODE.LOCATION, {
      SiteID: "4",
    });
  }

  viewLocationById(id?: string | number): Observable<LocationResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["LocationIdEncode"] = encodedId;
      headersObj["SiteID"] = "4";
    }

    return this.baseApiService.getWithHeaders<LocationResponse[]>(
      API_URLS.LOC_CODE.VIEW_LOCATION,
      headersObj
    );
  }

  addComponent(componentBody: Component): Observable<ComponentResponse> {
    return this.baseApiService.post(
      API_URLS.COMPO_CODE.COMPONENTS,
      componentBody
    );
  }

  updateComponent(componentBody: Component): Observable<ComponentResponse> {
    return this.baseApiService.put(
      API_URLS.COMPO_CODE.COMPONENTS,
      componentBody
    );
  }

  deleteComponent(id?: string | number): Observable<ComponentResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["ComponentID"] = encodedId;
    }

    return this.baseApiService.deleteWithHeaders<ComponentResponse[]>(
      API_URLS.COMPO_CODE.COMPONENTS,
      headersObj
    );
  }

  deleteLocation(id?: string | number): Observable<LocationResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["LocationCodeID"] = encodedId;
    }

    return this.baseApiService.deleteWithHeaders<LocationResponse[]>(
      API_URLS.LOC_CODE.LOCATION,
      headersObj
    );
  }

  viewComponent(): Observable<ComponentResponse[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.COMPO_CODE.LIST_COMPONENTS,
      {
        ComponentIdEncode: "0",
      }
    );
  }

  getComponentList(): Observable<ComponentResponse[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.COMPO_CODE.LIST_COMPONENTS,
      {
        ComponentIdEncode: "0",
      }
    );
  }

  viewComponentById(id?: string | number): Observable<ComponentResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["componentIdEncoded"] = encodedId;
    }

    return this.baseApiService.getWithHeaders<ComponentResponse[]>(
      API_URLS.COMPO_CODE.VIEW_COMPONENTS,
      headersObj
    );
  }

  addExchange(exchangeBody: Exchange): Observable<ExchangeResponse> {
    return this.baseApiService.post(API_URLS.EXCH_RATE.EXCH_RATE, exchangeBody);
  }

  viewExchange(): Observable<ExchangeResponse[]> {
    return this.baseApiService.getWithHeaders(API_URLS.EXCH_RATE.EXCH_RATE, {
      DMCurrencyId: "4",
      SiteID: "4",
    });
  }

  // addComponent(componentBody: Component): Observable<ComponentResponse> {
  //   return this.baseApiService.post(
  //     API_URLS.COMPO_CODE.COMPONENTS,
  //     componentBody
  //   );
  // }

  // viewComponent(): Observable<ComponentResponse[]> {
  //   // return this.baseApiService.get('http://localhost:3000/componentData');
  //   return this.baseApiService.get(API_URLS.COMPO_CODE.LIST_COMPONENTS);

  // }

  addEdi(ediBody: Edi): Observable<EdiResponse> {
    return this.baseApiService.post(API_URLS.EDI_CONFIG.EDI_CONFIG, ediBody);
  }

  //   viewEdi(): Observable<EdiResponse[]> {
  //   return this.baseApiService.getWithHeaders(API_URLS.EDI_CONFIG.EDI_CONFIG, {
  //    OperatorId: '1',
  //    EDITypeId: '1',
  //    SiteID: '4'
  //   });
  // }

  // ... existing code ...
  getedi(id?: string): Observable<EdiResponse[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["OperatorId"] = id || "0";
    headersObj["EDITypeId"] = "1";
    if (id) {
      headersObj["ID"] = id;
    }

    return this.baseApiService.getWithHeaders<EdiResponse[]>(
      API_URLS.EDI_CONFIG.EDI_CONFIG,
      headersObj
    );
  }
  // ... existing code ...

  getCommunicationType(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EDI_CONFIG.COMMUNICATION_TYPE);
  }

  getLoadFrequency(): Observable<any[]> {
    return this.baseApiService.get(API_URLS.EDI_CONFIG.LOAD_FREQUENCY);
  }

  updateEdi(ediBody: any): Observable<EdiResponse> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      SiteID: "4",
      OperatorId: ediBody.OperatorID,
      EDITypeId: "1",
    });
    return this.baseApiService.posts<EdiResponse>(
      API_URLS.EDI_CONFIG.EDI_CONFIG,
      ediBody,
      { headers }
    );
  }

  getOperatorList(siteId: string): void {
    const headers = {
      SiteID: siteId,
    };

    this.baseApiService
      .getWithHeaders(API_URLS.EDI_CONFIG.OPERATOR_EDI_CONFIG, headers)
      .subscribe((response: any) => {
        this.operatorList = response;
      });
  }

  addRepairContract(
    contractBody: any,
    file: any
  ): Observable<ContractResponse> {
    const formData = new FormData();

    Object.keys(contractBody).forEach((key) => {
      formData.append(`model.model.${key}`, contractBody[key]);
    });

    if (file) {
      formData.append("model.file", file, file.name);
    }

    return this.baseApiService.postFile(
      API_URLS.CONTRACT.REPAIR_CONTRACT,
      formData
    );
  }

  getOperatorCodeList(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders(
      API_URLS.CONTRACT.OPERATOR_CODE_LIST,
      { headers }
    );
  }

  getContractCodeList(id?: number): Observable<any[]> {
    const headers = new HttpHeaders({
      MMContractId: id?.toString() || "0",
    });
    return this.baseApiService.getHeaders<any>(
      API_URLS.CONTRACT.PARTCONTRACT_CODE,
      { headers }
    );
  }

  getContractCodeListById(): Observable<any[]> {
    const headers = new HttpHeaders({
      SiteID: "4",
    });
    return this.baseApiService.getHeaders<any>(
      API_URLS.CONTRACT.PARTCONTRACT_CODE_LIST,
      { headers }
    );
  }

  addPartsContract(
    contractBody: any,
    file: File
  ): Observable<ContractResponse> {
    const formData = new FormData();

    Object.keys(contractBody).forEach((key) => {
      formData.append(`model.model.${key}`, contractBody[key]);
    });

    if (file) {
      formData.append("model.file", file, file.name);
    }

    return this.baseApiService.postFile(
      API_URLS.CONTRACT.PART_CONTRACT,
      formData
    );
  }

  addHourContract(
    contractBody: any,
    file: any
  ): Observable<HourContractUpdateRequest> {
    const formData = new FormData();

    Object.keys(contractBody).forEach((key) => {
      formData.append(`model.model.${key}`, contractBody[key]);
    });

    if (file) {
      formData.append("model.file", file, file.name);
    }

    return this.baseApiService.postFile(
      API_URLS.CONTRACT.HOUR_CONTRACT,
      formData
    );
  }

  getCreditRows(): Observable<any[]> {
    const headers = new HttpHeaders({
      ID: "-1",
    });
    return this.baseApiService.getHeaders<any>(API_URLS.EDI_CONFIG.EDI_CONFIG, {
      headers,
    });
  }

  // viewContract(id?: string | number): Observable<ContractResponse[]> {
  //   let headersObj: { [key: string]: string } = {};
  //   if (id !== undefined && id !== null) {
  //     // const encodedId = btoa(id.toString());
  //     headersObj['RepairMaterialID'] = `${id}`;
  //     headersObj['SiteID'] = '4'; //TODO
  //   }

  //   return this.baseApiService.getWithHeaders<ContractResponse[]>(
  //     API_URLS.CONTRACT.REPAIR_CONTRACT_LIST,
  //     headersObj
  //   );
  // }

  // addComponent(componentBody: Component, id?: string | number): Observable<ComponentResponse> {
  //   let url = API_URLS.COMPO_CODE.COMPONENTS;

  //   if (id !== undefined && id !== null) {
  //     const encodedId = encodeBase64(id.toString());
  //     url = `${url}/${encodedId}`; // Edit case
  //   }

  //   return this.baseApiService.post<Component, ComponentResponse>(url, componentBody);
  // }

  addCodeCost(codeCostBody: CodeCost): Observable<CodeCostResponse> {
    return this.baseApiService.post(
      API_URLS.REP_MAT_CD_COST.REPAIR_MAT_COST,
      codeCostBody
    );
  }

  deleteCodeCost(id?: string | number): Observable<CodeCostResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["RepairMaterialID"] = encodedId;
    }

    return this.baseApiService.deleteWithHeaders<CodeCostResponse[]>(
      API_URLS.REP_MAT_CD_COST.REPAIR_MAT_COST,
      headersObj
    );
  }

  viewCodeCost(): Observable<CodeCostResponse[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.REP_MAT_CD_COST.REPAIR_MAT_COST,
      {
        SiteID: "4",
      }
    );
  }

  viewCodeCostById(id?: string | number): Observable<CodeCostResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      // const encodedId = btoa(id.toString());
      headersObj["RepairMaterialID"] = `${id}`;
      headersObj["SiteID"] = "4"; //TODO
    }

    return this.baseApiService.getWithHeaders<CodeCostResponse[]>(
      API_URLS.REP_MAT_CD_COST.VIEW_REPAIR_MAT_COST,
      headersObj
    );
  }

  updateCodeCost(codeCostBody: CodeCost): Observable<CodeCostResponse> {
    return this.baseApiService.put(
      API_URLS.REP_MAT_CD_COST.REPAIR_MAT_COST,
      codeCostBody
    );
  }

  addModeCodeSet(
    modeCodeSetBody: ModeCodeSet
  ): Observable<ModeCodeSetResponse> {
    return this.baseApiService.post(
      API_URLS.INV_MAP.REPAIR_MODE,
      modeCodeSetBody
    );
  }

  updateModeCodeSet(
    modeCodeSetBody: RepairSet
  ): Observable<ModeCodeSetResponse> {
    return this.baseApiService.put(
      API_URLS.INV_MAP.UPDATE_REPAIR_MODE,
      modeCodeSetBody
    );
  }

  viewModeCodeSet(): Observable<ModeCodeSetResponse[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.INV_MAP.LIST_REPAIR_MODE,
      {
        RepairSetID: "0",
        SiteID: "4",
      }
    );
  }

  viewModeCodeSetById(id?: string | number): Observable<ModeCodeSetResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["RepairSetID"] = encodedId;
      headersObj["SiteID"] = "4";
    }

    return this.baseApiService.getWithHeaders<ModeCodeSetResponse[]>(
      API_URLS.INV_MAP.VIEW_REPAIR_MODE,
      headersObj
    );
  }

  getModeCodeList(repairSetId: string | number): Observable<any[]> {
    const headers = {
      RepairSetID: repairSetId.toString(),
      SiteID: "4",
    };
    return this.baseApiService.getWithHeaders(
      API_URLS.INV_MAP.REPAIR_SET_ITEM,
      headers
    );
  }

  deleteModeCodeList(id: string | number): Observable<CodeCostResponse[]> {
    const headers = {
      RepairSetID: id.toString(),
      SiteID: "4",
    };
    return this.baseApiService.deleteWithHeaders<CodeCostResponse[]>(
      API_URLS.INV_MAP.DELETE_REPAIR_MODE,
      headers
    );
  }

  deleteModeCodeSetList(
    id: string | number,
    repairSetItemId: string | number
  ): Observable<CodeCostResponse[]> {
    const headers = {
      RepairSetID: id.toString(),
      SiteID: "4",
      RepairSetItemID: repairSetItemId.toString(),
    };
    return this.baseApiService.deleteWithHeaders<CodeCostResponse[]>(
      API_URLS.INV_MAP.DELETE_REPAIR_MODE_SET,
      headers
    );
  }

  getPaginatedModeCodeList(
    repairSetId: string | number,
    page: number,
    pageSize: number
  ): Observable<{ data: any[]; totalCount: number }> {
    const headers = {
      RepairSetID: repairSetId.toString(),
      SiteID: "4",
      Page: page.toString(),
      PageSize: pageSize.toString(),
    };

    return this.baseApiService.getWithHeaders(
      API_URLS.INV_MAP.REPAIR_SET_ITEM,
      headers
    );
  }

  addStaff(staffBody: Staff): Observable<StaffResponse> {
    return this.baseApiService.post(API_URLS.REP_STAFF.REPAIR_STAFF, staffBody);
  }

  deleteStaff(id?: string | number): Observable<StaffResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["RepairStaffID"] = encodedId;
    }
    return this.baseApiService.deleteWithHeaders<StaffResponse[]>(
      API_URLS.REP_STAFF.REPAIR_STAFF,
      headersObj
    );
  }

  updateStaff(staffBody: Staff): Observable<StaffResponse> {
    return this.baseApiService.put(API_URLS.REP_STAFF.REPAIR_STAFF, staffBody);
  }

  getStaffList(): Observable<StaffResponse[]> {
    return this.baseApiService.getWithHeaders(
      API_URLS.REP_STAFF.REPAIR_STAFF_LIST,
      {
        siteId: "4",
      }
    );
  }

  viewStaffById(id?: string | number): Observable<StaffResponse[]> {
    let headersObj: { [key: string]: string } = {};
    if (id !== undefined && id !== null) {
      const encodedId = btoa(id.toString());
      headersObj["RepairStaffIdEnCode"] = encodedId;
    }
    return this.baseApiService.getWithHeaders<StaffResponse[]>(
      API_URLS.REP_STAFF.VIEW_REPAIR_STAFF,
      headersObj
    );
  }

  getRepairStaff() {
    this.baseApiService
      .get(API_URLS.REP_STAFF.STAFF_CATEGORY)
      .subscribe((response: any) => {
        this.staffList = response;
      });
  }

  getByIdModel(methodName: any, obj: any) {
    return this.baseApiService.getByIdModel(methodName, obj);
  }

  async fetchDataForSite() {
    const siteId = "4";
    try {
      const data = await this.getByIdModel(
        API_URLS.EDI_CONFIG.EDI_CONFIG,
        siteId
      );
      const test = data;
      console.log("Data received:", test); // Consider logging or further processing the data
    } catch (error) {
      console.error("Error fetching data:", error);
      // Handle the error appropriately (e.g., display a user-friendly message)
    }
  }

  getContract(): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["CountryIdEnCode"] = "NA==";

    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.CONTRACT.REPAIR_CONTRACT_LIST + "?Contract=0",
      headersObj
    );
  }

  getRepairList(): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["Contract"] = "5";
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.CONTRACT.REPAIR_CONTRACT_LIST,
      headersObj
    );
  }

  getPartList(): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["Contract"] = "4";
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.CONTRACT.PART_CONTRACT_LIST,
      headersObj
    );
  }

  getHourList(): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["Contract"] = "3";
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.CONTRACT.HOUR_CONTRACT_LIST,
      headersObj
    );
  }

  addModeCode(modeCodeBody: ModeCodeSetResponse): Observable<ModeCodeSet> {
    return this.baseApiService.post(
      API_URLS.INV_MAP.ADD_MODE_CODE,
      modeCodeBody
    );
  }

  getModeCodeSetDetail(RepairSetItemID: number): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["RepairSetID"] = "0";
    headersObj["RepairSetItemID"] = RepairSetItemID.toString();
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.INV_MAP.GET_MODE_CODE_SET_DETAIL,
      headersObj
    );
  }

  getRepairMaterialDetail(): Observable<any[]> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["RepairSetItemID"] = "0";
    return this.baseApiService.getWithHeaders<any[]>(
      API_URLS.INV_MAP.GET_REPAIR_MATERIAL_DETAIL,
      headersObj
    );
  }

  getRepairMaterialDetailID(
    Id: number,
    RPId: number
  ): Observable<RepairMaterialDto[] | RepairMaterialDto | ModeCodeDto> {
    let headersObj: { [key: string]: string } = {};
    headersObj["SiteID"] = "4";
    headersObj["RepairSetItemID"] = Id.toString();
    headersObj["RepairSetID"] = RPId.toString();
    return this.baseApiService.getWithHeaders<ModeCodeDto>(
      API_URLS.INV_MAP.GET_REPAIR_MATERIAL_DETAIL,
      headersObj
    );
  }

  addRepairMaterial(modeCodeBody: RepairSetDto): Observable<any> {
    return this.baseApiService.post(
      API_URLS.INV_MAP.ADD_MODE_CODE,
      modeCodeBody
    );
  }
}
