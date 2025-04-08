import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class SecurityHeadersInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    let modifiedReq = request;

    modifiedReq = request.clone({
      setHeaders: {
       'X-Frame-Options': 'DENY',
        'X-XSS-Protection': '0',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        //'Content-Type': 'text/html; charset=UTF-8',
        // 'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
        // 'Access-Control-Allow-Origin': 'https://secauditucp.balmerlawrie.co.in',
        'Cross-Origin-Opener-Policy': 'same-origin',
        'Cross-Origin-Embedder-Policy': 'require-corp',
        'Cross-Origin-Resource-Policy': 'same-site',
        'X-DNS-Prefetch-Control': 'off',
      },
    });

    // if (
    //   modifiedReq.headers.has('Content-Type') &&
    //   ['POST', 'PUT', 'PATCH'].includes(modifiedReq.method)
    // ) {
    //   modifiedReq = modifiedReq.clone({
    //     setHeaders: {
    //       'Content-Type': 'application/json', // Apply only for JSON requests
    //     },
    //   });
    // }

    const isFormUrlEncodedEndpoint = request.url.includes('GetCustomerInvoices');

    if (
      !modifiedReq.headers.has('Content-Type') &&
      ['POST', 'PUT', 'PATCH'].includes(modifiedReq.method) && !isFormUrlEncodedEndpoint
    ) {
      modifiedReq = modifiedReq.clone({
        setHeaders: {
          'Content-Type': 'application/json',
        },
      });
    }

    return next.handle(modifiedReq);
  }
}
