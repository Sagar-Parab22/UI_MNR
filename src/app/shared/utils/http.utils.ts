import { HttpHeaders } from "@angular/common/http";

/**
 * Utility function to create HTTP headers that skip the global loader
 * Useful for file downloads, exports, or other requests where you don't want to show the loader
 */
export function skipLoader(): HttpHeaders {
  return new HttpHeaders({
    "X-Skip-Loader": "true",
  });
}

/**
 * Utility function to create HTTP options that skip the global loader
 */
export function skipLoaderOptions(): { headers: HttpHeaders } {
  return {
    headers: skipLoader(),
  };
}
