import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environment/environment';

export const baseUrlInterceptor: HttpInterceptorFn = (req, next) => {
  
  const baseUrl = environment.apiBaseUrl;
  const version = environment.apiVersion;

  // Skip full URLs
  if (/^https?:\/\//i.test(req.url)) {
    return next(req);
  }

  const updatedReq = req.clone({
    url: `${baseUrl}/${version}/${req.url}`
  });

  return next(updatedReq);
};
