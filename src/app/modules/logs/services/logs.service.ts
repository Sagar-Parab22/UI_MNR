import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { API_URLS } from "../../../shared/constants/constants";
import { BaseApiService } from "../../../shared/service/base-api.service";
import { NavigationItem } from "../../../layout/models/navigation.interface";
import { HttpClient, HttpParams } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class LogsService {
  baseApiService = inject(BaseApiService);
  http = inject(HttpClient);
  tableList: any[] = [];
  userList: any[] = [];

  getErrorLog(FromDate?: string, ToDate?: string): Observable<any[]> {
    const headersObj: { [key: string]: string } = {};

    if (FromDate) {
      headersObj["FromDate"] = FromDate;
    }

    if (ToDate) {
      headersObj["ToDate"] = ToDate;
    }

    return this.baseApiService.getWithHeaders(
      API_URLS.LOGS.ERRORLOG_LIST,
      headersObj
    );
  }

  getAuditLog(
    tableName: string,
    fromDate?: string,
    toDate?: string
  ): Observable<any[]> {
    debugger;
    const headers: any = {
      SiteID: "4",
    };

    if (tableName) headers["tableName"] = tableName;
    if (fromDate) headers["Fromdate"] = fromDate;
    if (toDate) headers["Todate"] = toDate;

    return this.baseApiService.getWithHeaders(
      API_URLS.LOGS.AUDITLOG_LIST,
      headers
    );
  }

  getUserNavigation(
    FromDate?: string,
    ToDate?: string,
    UserId?: string
  ): Observable<any[]> {
    debugger;
    const headersObj: { [key: string]: string } = {};

    if (FromDate) {
      headersObj["FromDate"] = FromDate;
    }

    if (ToDate) {
      headersObj["ToDate"] = ToDate;
    }

    if (UserId && UserId.trim() !== "") {
      headersObj["UserId"] = UserId;
    }

    return this.baseApiService.getWithHeaders(
      API_URLS.LOGS.USER_NAVIGATION,
      headersObj
    );
  }

  getTableName() {
    this.baseApiService.get(API_URLS.LOGS.TABLE_NAME).subscribe((res: any) => {
      this.tableList = res;
    });
  }

  getUserList() {
    this.baseApiService.get(API_URLS.LOGS.USER_LIST).subscribe((res: any) => {
      this.userList = res;
    });
  }

  // logNavigation(pageUrl: string, deviceInfo: string, ipAddress: string) {
  //   this.baseApiService.post(API_URLS.LOGS.LOG_NAVIGATION, {
  //     pageUrl,
  //     deviceInfo,
  //     ipAddress,
  //   });
  // }

  private getCurrentTimestamp(): string {
    const now = new Date();
    const offset = now.getTimezoneOffset();
    const localTime = new Date(now.getTime() - offset * 60 * 1000);
    return localTime.toISOString().replace("Z", "+05:30");
  }

  private async getSystemIP(): Promise<string> {
    return new Promise((resolve) => {
      const RTCPeerConnection =
        window.RTCPeerConnection || (window as any).webkitRTCPeerConnection;
      if (!RTCPeerConnection) {
        resolve("0.0.0.0");
        return;
      }

      const pc = new RTCPeerConnection({ iceServers: [] });
      pc.createDataChannel("");
      pc.createOffer()
        .then((offer) => pc.setLocalDescription(offer))
        .catch(() => resolve("0.0.0.0"));

      pc.onicecandidate = (ice) => {
        if (!ice || !ice.candidate || !ice.candidate.candidate) {
          resolve("0.0.0.0");
          return;
        }

        const match = ice.candidate.candidate.match(
          /([0-9]{1,3}(\.[0-9]{1,3}){3})/
        );
        if (match) {
          resolve(match[1]);
        } else {
          resolve("0.0.0.0");
        }
        pc.onicecandidate = null;
        pc.close();
      };
    });
  }

  logNavigation(
    pageUrl: string,
    deviceInfo: string = "Visited",
    ipAddress?: string
  ): Observable<any> {
    debugger;
    const userDetailsRaw =
      localStorage.getItem("UserDetails") ||
      sessionStorage.getItem("UserDetails");

    let user = "anonymous";
    let siteId = localStorage.getItem("siteId");

    if (userDetailsRaw) {
      try {
        const userDetails = JSON.parse(userDetailsRaw);
        user = userDetails.UserName || "anonymous";
        siteId = userDetails.SiteID || siteId;
      } catch (err) {
        console.error("Failed to parse user details:", err);
      }
    }

    return new Observable((observer) => {
      const ipPromise = ipAddress
        ? Promise.resolve(ipAddress)
        : this.getSystemIP();

      ipPromise.then((systemIP) => {
        const log: NavigationItem = {
          UserID: user,
          PageUrl: pageUrl || null,
          Timestamp: this.getCurrentTimestamp(),
          DeviceInfo: deviceInfo || null,
          IPAddress: systemIP || null,
          SiteID: siteId || null,
        };

        this.http.post(API_URLS.LOGS.LOG_NAVIGATION, log).subscribe({
          next: (res) => observer.next(res),
          error: (err) => observer.error(err),
          complete: () => observer.complete(),
        });
      });
    });
  }

  constructor() {}
}
