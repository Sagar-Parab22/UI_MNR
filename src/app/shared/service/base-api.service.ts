import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
//import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root',
})
export class BaseApiService {
  //private readonly BASE_URL = `${environment.apiBaseUrl}/`;

  constructor(private http: HttpClient) {}

  private readonly httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  post<TRequest, TResponse>(
    url: string,
    body: TRequest
  ): Observable<TResponse> {
    return this.http.post<TResponse>(url, body, this.httpOptions);
  }

  postFile<TRequest, TResponse>(
    url: string,
    body: TRequest
  ): Observable<TResponse> {
    return this.http.post<TResponse>(url, body);
  }

  get<TResponse>(url: string): Observable<TResponse> {
    return this.http.get<TResponse>(url);
  }

  // 2. GET — with query parameters + typed response
  getWithQuery<TResponse>(
    url: string,
    queryParams: { [key: string]: string | number }
  ): Observable<TResponse> {
    const params = new HttpParams({ fromObject: queryParams });
    return this.http.get<TResponse>(url, { params });
  }

  // 3. GET — with headers as params + typed response
  getWithHeaders<TResponse>(
    url: string,
    headersObj: { [key: string]: string }
  ): Observable<TResponse> {
    const headers = new HttpHeaders(headersObj);
    return this.http.get<TResponse>(url, { headers });
  }

  // 4. PUT — body + typed response
  put<TRequest, TResponse>(url: string, body: TRequest): Observable<TResponse> {
    return this.http.put<TResponse>(url, body);
  }
}
