// core/interceptors/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const excludedUrls = [
    '/auth/login',
    '/auth/forgot-password',
    '/auth/reset-password'
  ];

  const shouldBypass = excludedUrls.some(url => req.url.includes(url));
  if (shouldBypass) {
    return next(req);
  }

  const token = sessionStorage.getItem('access_token');
  if (token) {
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
    return next(authReq);
  }

  return next(req);
};
