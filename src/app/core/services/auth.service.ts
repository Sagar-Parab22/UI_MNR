import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { BaseApiService } from "../../shared/service/base-api.service";
import { API_URLS } from "../../shared/constants/constants";

@Injectable({
    providedIn: 'root'
  })
  export class AuthService {
    //private readonly BASE_URL = `${environment.apiBaseUrl}/auth`;

    constructor(private baseApi:BaseApiService) {}
    
    login(credentials: { email: string; password: string }): Observable<any> {
      //return this.http.post(`${this.BASE_URL}/login`, credentials);
      return this.baseApi.post<any,any>(API_URLS.AUTH.LOGIN, credentials);
    }
  
    register(data: any): Observable<any> {
      return this.baseApi.post(API_URLS.AUTH.REGISTER, data);
    }
  
    forgotPassword(email: string): Observable<any> {
      return this.baseApi.post(API_URLS.AUTH.FORGOT_PASSWORD, { email });
    }
  
    resetPassword(token: string, newPassword: string): Observable<any> {
      return this.baseApi.post(API_URLS.AUTH.RESET, {
        token,
        password: newPassword
      });
    }

    // This could also check localStorage, cookies, or a BehaviorSubject
    isLoggedIn(): boolean {
      const token = sessionStorage.getItem('access_token');
      return !!token;
    }
  
    logout(): void {
      sessionStorage.removeItem('access_token');
      // Add redirection if needed
    }
  }