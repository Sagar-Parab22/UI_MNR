import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

    private excludedUrls = [
        '/auth/login',
        '/auth/forgot-password',
        '/auth/reset-password'
      ];

      intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        const shouldBypass = this.excludedUrls.some(url => req.url.includes(url));
    
        if (shouldBypass) {
          // Skip attaching token
          return next.handle(req);
        }
    
        const token = sessionStorage.getItem('access_token');
        if (token) {
          const cloned = req.clone({
            headers: req.headers.set('Authorization', `Bearer ${token}`)
          });
          return next.handle(cloned);
        }
    
        return next.handle(req);
      }
}
