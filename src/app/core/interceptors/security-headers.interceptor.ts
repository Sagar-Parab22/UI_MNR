// core/interceptors/security-headers.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';

export const securityHeadersInterceptor: HttpInterceptorFn = (req, next) => {
  let modifiedReq = req.clone({
    setHeaders: {
      'X-Frame-Options': 'DENY',
      'X-XSS-Protection': '0',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
      'Cross-Origin-Resource-Policy': 'same-site',
      'X-DNS-Prefetch-Control': 'off'
    }
  });

  const isFormUrlEncodedEndpoint = req.url.includes('GetCustomerInvoices');

  const shouldAddContentType =
    !modifiedReq.headers.has('Content-Type') &&
    ['POST', 'PUT', 'PATCH'].includes(modifiedReq.method) &&
    !isFormUrlEncodedEndpoint;

  if (shouldAddContentType) {
    modifiedReq = modifiedReq.clone({
      setHeaders: {
        'Content-Type': 'application/json'
      }
    });
  }

  return next(modifiedReq);
};
