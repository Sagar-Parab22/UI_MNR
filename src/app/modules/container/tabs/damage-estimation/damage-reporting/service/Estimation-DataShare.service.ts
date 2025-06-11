import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

import {
  FormSelectionData,
  PartCodeSharedType,
  PendingEstimation,
  SharedDataType,
} from "../../models/damage-reporting.interface";

export interface GridData {
  formData: FormSelectionData;
  // mainFormData: any;
}

export interface allGridData {
  GridDataForm: PendingEstimation;
}

export interface EstimationData {
  GeoId: number;
  EstimateId: number;
  EstimateNo: string;
  EstimateDoneBy: string;
  CSCPlateNo: string;
  ManfMonthYr: string;
  ContPayLoad: number;
  ContTareWt: number;
  ACEPNo: string;
  CompleteUpdate: string;
  ESTSTATUSTYPE: string;
  CrtBy: string;
  MfgId: string;
  DMCurrencyId: number;
  SiteID: number;
  MFgName: string;
  Comments: string;
  ErrorMsg: string | null;
  EstimateNoOut: string;
  PendingEstimationCompletion: any[];
}

export interface gridDataSave {
  GeoId: number;
  EstimateId: number;
  EstimateNo: string;
  EstimateDoneBy: string;
  CSCPlateNo: string;
  ManfMonthYr: string;
  componentCodeName: string;
  damageTypeName: string;
  locationCodeName: string;
  repairTypeName: string;
  uomName: string;
  responsibleName: string;
  PartNo: string;
  Qty: number;
}

@Injectable({ providedIn: "root" })
export class SharedService {
  private dataSource = new BehaviorSubject<SharedDataType | null>(null);
  sharedData$ = this.dataSource.asObservable();
  private partData = new BehaviorSubject<any>(null);
  partData$ = this.partData.asObservable();

  private estimationDataSubject = new BehaviorSubject<EstimationData | null>(
    null
  );
  estimationData$ = this.estimationDataSubject.asObservable();

  private gridDataSubject = new BehaviorSubject<GridData | null>(null);
  gridData$ = this.gridDataSubject.asObservable();

  private GridDataList = new BehaviorSubject<PendingEstimation | null>(null);
  gridDataList$ = this.GridDataList.asObservable();

  private repairSetItemDetailsDataSubject = new BehaviorSubject<any[]>([]);
  repairSetItemDetailsData$ =
    this.repairSetItemDetailsDataSubject.asObservable();

  public setData(data: SharedDataType) {
    this.dataSource.next(data);
  }

  public getSharedData(): Observable<SharedDataType | null> {
    return this.dataSource.asObservable();
  }

  setEstimationData(data: EstimationData) {
    this.estimationDataSubject.next(data);
  }

  setPartData(partData: any) {
    this.partData.next(partData);
    console.log(partData);
  }

  getPartData(): Observable<any> {
    return this.partData.asObservable();
  }

  setGridData(data: GridData) {
    this.gridDataSubject.next(data);
  }

  getGridData(): Observable<GridData | null> {
    return this.gridDataSubject.asObservable();
  }

  clearGridData() {
    this.gridDataSubject.next(null);
  }

  setGridDataList(data: PendingEstimation) {
    this.GridDataList.next(data);
  }

  getEstimationData(): Observable<any | null> {
    // return this.estimationDataSubject.value;
    return this.GridDataList.asObservable();
  }

  setRepairSetItemDetailsData(data: any[]) {
    this.repairSetItemDetailsDataSubject.next(data);
  }
}

@Injectable({ providedIn: "root" })
export class PartCodeService {
  private dataSource = new BehaviorSubject<PartCodeSharedType | null>(null);
  sharedData$ = this.dataSource.asObservable();

  public async setData(data: PartCodeSharedType): Promise<void> {
    this.dataSource.next(data);
  }
}
