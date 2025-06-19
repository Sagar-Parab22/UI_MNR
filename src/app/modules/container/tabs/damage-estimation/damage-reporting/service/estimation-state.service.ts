import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EstimationStateService {

  constructor() { }

  private estimationState$ = new BehaviorSubject<{ dmCurrencyId: number; Comments: string }>({
    dmCurrencyId: 0,
    Comments: ''
  });

  getEstimationState(): Observable<{ dmCurrencyId: number; Comments: string }> {
    return this.estimationState$.asObservable();
  }

  // Method to update state
  updateEstimationState(data: { dmCurrencyId: number; Comments: string }) {
    this.estimationState$.next(data);
  }
}
