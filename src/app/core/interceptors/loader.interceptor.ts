import { HttpInterceptorFn } from "@angular/common/http";
import { inject } from "@angular/core";
import { finalize } from "rxjs/operators";
import { LoaderService } from "../services/loader.service";

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(LoaderService);

  // Skip loader for certain requests (like file downloads, etc.)
  const skipLoader =
    req.headers.has("X-Skip-Loader") ||
    req.url.includes("/download") ||
    req.url.includes("/export");

  if (skipLoader) {
    return next(req);
  }

  // Show loader
  loaderService.show();

  return next(req).pipe(
    finalize(() => {
      loaderService.hide();
    })
  );
};
