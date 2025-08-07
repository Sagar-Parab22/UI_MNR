// core/interceptors/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const excludedUrls = [
    '/auth/login',
    '/auth/forgot-password',
    '/auth/reset-password',
    'http://172.16.23.54:8030/DMS/EmptyGateIn/GetContainerListForMNR'
  ];

  const shouldBypass = excludedUrls.some(url => req.url.includes(url));
  if (shouldBypass) {
    return next(req);
  }

  const token = localStorage.getItem('jwt');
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
