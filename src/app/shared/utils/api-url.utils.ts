import { environment } from "../../../environment/environment";

export function buildApiUrl(endpoint: string): string {
    return `${environment.apiBaseUrl}/${endpoint}`;
  }