import { HttpRequest, HttpHandlerFn, HttpEvent } from "@angular/common/http";
import { Observable, from } from "rxjs";
import { switchMap } from "rxjs/operators";
import { CryptoServiceFactory } from "../../shared/utils/cryptoServiceFactory";

export function encryptHeaderInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  if (req.method !== "GET") {
    return next(req);
  }

  const encryptionType: "AES-GCM" | "AES-CBC" = "AES-GCM";
  const excludedHeaders = [
    "authorization",
    "content-type",
    "accept",
    "x-requested-with",
    "cache-control",
    "pragma",
  ];

  const encryptionService = CryptoServiceFactory.getStrategy(encryptionType);

  const headersToEncrypt = req.headers
    .keys()
    .filter((key) => !excludedHeaders.includes(key.toLowerCase()));

  return from(
    Promise.all(
      headersToEncrypt.map(async (key) => {
        const value = req.headers.get(key)!;
        const encrypted = await encryptionService.encrypt(value);
        return [key, encrypted] as [string, string];
      })
    )
  ).pipe(
    switchMap((encryptedHeaders) => {
      let updatedHeaders = req.headers;
      for (const [key, encrypted] of encryptedHeaders) {
        updatedHeaders = updatedHeaders.set(key, encrypted);
      }

      updatedHeaders = updatedHeaders.set("X-Enc-Alg", encryptionType);
      const updatedRequest = req.clone({ headers: updatedHeaders });
      return next(updatedRequest);
    })
  );
}
