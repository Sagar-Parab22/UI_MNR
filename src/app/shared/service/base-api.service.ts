import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { firstValueFrom, Observable } from "rxjs";
import { encodeBase64 } from "../utils/base64.util";
//import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: "root",
})
export class BaseApiService {
  //private readonly BASE_URL = `${environment.apiBaseUrl}/`;

  constructor(private http: HttpClient) {}

  private readonly httpOptions = {
    headers: new HttpHeaders({ "Content-Type": "application/json" }),
  };

  post<TRequest, TResponse>(
    url: string,
    body: TRequest
  ): Observable<TResponse> {
    return this.http.post<TResponse>(url, body, this.httpOptions);
  }

  posts<TResponse>(
    url: string,
    body: any,
    options?: { headers?: HttpHeaders } // Make options optional and specify headers
  ): Observable<TResponse> {
    const requestOptions = options
      ? { ...this.httpOptions, headers: options.headers }
      : this.httpOptions;
    return this.http.post<TResponse>(url, body, requestOptions);
  }

  postFile<TRequest, TResponse>(
    url: string,
    body: TRequest
  ): Observable<TResponse> {
    return this.http.post<TResponse>(url, body);
  }

  get<T>(url: string, options?: { params?: HttpParams }): Observable<T> {
    return this.http.get<T>(url, options);
  }

  async getAsync<TResponse>(url: string): Promise<TResponse> {
    const observable = this.http.get<TResponse>(url);
    return await firstValueFrom(observable);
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
  // getWithHeaders<TResponse>(
  //   url: string,
  //   headersObj: { [key: string]: string }
  // ): Observable<TResponse> {
  //   const headers = new HttpHeaders(headersObj);
  //   return this.http.get<TResponse>(url, { headers });
  // }

  getWithHeadersDownload<TResponse>(
    url: string,
    bodyParams?: any,
    headerParams?: { [key: string]: string },
    responseType: 'arraybuffer' | 'json' = 'json'
  ): Observable<TResponse> {
    const headers = new HttpHeaders(headerParams || {});
    return this.http.get<TResponse>(url, {
      headers,
      responseType: responseType as any // important cast
    });
  }

  getWithHeaders<TResponse>(
    url: string,
    headersObj: { [key: string]: string },
    queryParamsObj?: { [key: string]: any },
    id?: string | number
  ): Observable<TResponse> {
    const headers = new HttpHeaders(headersObj);
    let params = new HttpParams();

    if (queryParamsObj) {
      Object.keys(queryParamsObj).forEach((key) => {
        if (
          queryParamsObj[key] !== null &&
          queryParamsObj[key] !== undefined &&
          queryParamsObj[key] !== ""
        ) {
          params = params.set(key, queryParamsObj[key]);
        }
      });
    }

    if (id !== undefined && id !== null) {
      const encodedId = encodeBase64(id.toString());
      url = `${url}/${encodedId}`;
    }

    return this.http.get<TResponse>(url, { headers, params });
  }

  async getWithHeadersAsync<TResponse>(
    url: string,
    headersObj: { [key: string]: string },
    id?: string | number
  ): Promise<TResponse> {
    const headers = new HttpHeaders(headersObj);

    // Append encoded ID if provided
    if (id !== undefined && id !== null) {
      const encodedId = encodeBase64(id.toString());
      url = `${url}/${encodedId}`;
    }

    const observable = this.http.get<TResponse>(url, { headers });
    return await firstValueFrom(observable);
  }

  // 4. PUT — body + typed response
  put<TRequest, TResponse>(url: string, body: TRequest): Observable<TResponse> {
    return this.http.put<TResponse>(url, body);
  }

  putWithHeaders<TResponse>(
    url: string,
    headersObj: { [key: string]: string },
    id?: string | number
  ): Observable<TResponse> {
    if (id !== undefined && id !== null) {
      const encodedId = encodeBase64(id.toString());
      headersObj["EncodedId"] = encodedId; // Or use a custom header key
    }

    const headers = new HttpHeaders(headersObj);

    return this.http.put<TResponse>(url, { headers });
  }

  // 5. DELETE — with headers + typed response
  deleteWithHeaders<TResponse>(
    url: string,
    headersObj: { [key: string]: string },
    id?: string | number
  ): Observable<TResponse> {
    if (id !== undefined && id !== null) {
      const encodedId = encodeBase64(id.toString());
      headersObj["EncodedId"] = encodedId; // or use any specific header name like 'ComponentIdEncode'
    }
    const headers = new HttpHeaders(headersObj);

    return this.http.delete<TResponse>(url, { headers });
  }

  delete<TResponse>(
    url: string,
    headersObj: { [key: string]: string },
  ): Observable<TResponse> {
   
    const headers = new HttpHeaders(headersObj);

    return this.http.delete<TResponse>(url, { headers });
  }

  // deleteWithBodyOnly<TResponse>(
  //   url: string,
  //   body: any,
  // ) : Observable<TResponse>{
  //   return this.http.delete(url,body)
  // }

  deleteWithBody<TResponse>(
    url: string,
    headersObj?: { [key: string]: string },
    id?: string | number,
    formBody?: any // include body here
  ): Observable<TResponse> {
    const headers = new HttpHeaders({
      ...headersObj,
      ...(id !== undefined && id !== null
        ? { EncodedId: encodeBase64(id.toString()) }
        : {}),
    });

    return this.http.delete<TResponse>(url, {
      headers,
      body: formBody, // Include body in delete request
    });
  }

  getHeaders<T>(
    url: string,
    options: { headers?: HttpHeaders }
  ): Observable<T> {
    return this.http.get<T>(url, options);
  }

  // public async getByIdModel(url: string, model: any): Promise<any> {
  //   return await this.http.post<any>(url, model).pipe().toPromise();
  // }

  async getByIdModel(url: string, model: any): Promise<any> {
    try {
      return await firstValueFrom(this.http.post<any>(url, model));
    } catch (error) {
      throw error; // Re-throw the error to be caught by the calling service
    }
  }
}
