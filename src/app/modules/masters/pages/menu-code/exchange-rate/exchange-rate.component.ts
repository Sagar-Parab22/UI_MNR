import { Component } from '@angular/core';
import { ListExchangeComponent } from './list-exchange/list-exchange.component';

@Component({
  selector: 'app-exchange-rate',
  standalone: true,
  imports: [ListExchangeComponent],
  templateUrl: './exchange-rate.component.html',
  styleUrl: './exchange-rate.component.css',
})
export class ExchangeRateComponent {}
