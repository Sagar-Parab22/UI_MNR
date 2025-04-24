import { inject, Injectable } from '@angular/core';
import { BaseApiService } from '../../../shared/service/base-api.service';
import { Observable } from 'rxjs';
import {
  GasTools,
  GasToolsResponse,
} from '../models/gas-tools/add-gastools.interface';
import { API_URLS } from '../../../shared/constants/constants';

@Injectable({
  providedIn: 'root',
})
export class MastersService {
  baseApiService = inject(BaseApiService);

  constructor() {}

  addGasTools(gasToolsBody: GasTools): Observable<GasToolsResponse> {
    return this.baseApiService.post(API_URLS.GAS_TOOLS.GAS_TOOL, gasToolsBody);
  }

  viewGasTools(): Observable<GasToolsResponse[]> {
    //return this.baseApiService.getWithQuery<GasToolsResponse[]>('GasTools', {});
    return this.baseApiService.get('http://localhost:3000/gasToolsData');
  }
}
