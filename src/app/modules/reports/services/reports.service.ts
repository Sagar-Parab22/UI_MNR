import { inject, Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { API_URLS } from '../../../shared/constants/constants';
import { Observable } from 'rxjs';
import { HttpHeaders } from '@angular/common/http';
import { ReportConfigMetadata } from '../models/report.model';

@Injectable({
  providedIn: 'root'
})
export class ReportsService {
  baseApiService = inject(BaseApiService);
  constructor() { }

  getFieldTypes():Observable<any>  {
    return this.baseApiService.get(API_URLS.REPORTS.FIELD_TYPES);
  }

  getReportypes():Observable<any>  {
   // return this.baseApiService.get(API_URLS.REPORTS.TYPE_LIST);
   return this.baseApiService.getWithHeaders(API_URLS.REPORTS.TYPE_LIST,{CategoryId:'81'});
  }

  saveReportParameters(data:any,userId:any):Observable<any>  {
    return this.baseApiService.posts(API_URLS.REPORTS.SAVE_REPORT_CONFIG,data, {
      headers: new HttpHeaders({
        userId: userId.toString()
      })
    });
  }

  getReportParameters():Observable<any>  {
    return this.baseApiService.get(API_URLS.REPORTS.GET_REPORT_PARAMETERS);
  }

  getReportConfigList():Observable<ReportConfigMetadata[]>  {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_CONFIG,{SiteId:'4'});
  }

  getReportConfigDetails(reportID:string):Observable<any>  {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_CONFIG_DETAILS,{ID:reportID});
  }

  deleteReportParameter(paramID:string):Observable<any>  {
    return this.baseApiService.delete(API_URLS.REPORTS.DELETE_PARAMETERS,{ID:paramID});
  }

  deleteReportQuery(queryID:string):Observable<any>  {
    return this.baseApiService.delete(API_URLS.REPORTS.DELETE_QUERY,{ID:queryID});
  }

  getReportList():Observable<any>  {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_LIST,{userId: '4', siteId :'4'});
  }

  getReportFileTypeList():Observable<any>  {
    return this.baseApiService.get(API_URLS.REPORTS.GET_REPORT_FILETYPE_LIST);
  }

  getReportParamList(reportID:string):Observable<any>  {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_PARAM_LIST,{ReportID:reportID});
  }

  getReportQueryDataList(paramID:string):Observable<any>  {
    //return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_PARAM_LIST,{ReportID:reportID});
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_QUERYDATA_LIST,{ID:paramID,SiteID:'4'});
  }

  saveReportCreation(data:any,userId:string):Observable<any>  {
    const headers = new HttpHeaders({
      'userId': userId,
    });
    return this.baseApiService.posts(API_URLS.REPORTS.SAVE_REPORT_CREATION,data,{headers});
  }

  getDropdownOptionsById(paramId: string): Observable<{ Id: any; Name: string }[]> {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_QUERYDATA_LIST,{ID:paramId,SiteID:'4'});
  }

  downloadReport(reportId: string): Observable<any> {
    
    return this.baseApiService.getWithHeadersDownload(API_URLS.REPORTS.DOWNLOAD_REPORT,null,{ID:reportId,userId:'4'}, 'arraybuffer');
  }

  getReportCreation(reportId: string): Observable<any> {
    return this.baseApiService.getWithHeaders(API_URLS.REPORTS.GET_REPORT_CREATION,{ID:reportId});
  }

}
