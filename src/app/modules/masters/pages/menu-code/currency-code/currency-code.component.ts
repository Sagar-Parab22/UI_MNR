import { Component } from '@angular/core';
import { AddCurrencyComponent } from './add-currency/add-currency.component';
import { ListCurrencyComponent } from './list-currency/list-currency.component';

@Component({
  selector: 'app-currency-code',
  standalone: true,
  imports: [AddCurrencyComponent, ListCurrencyComponent],
  templateUrl: './currency-code.component.html',
  styleUrl: './currency-code.component.css',
})
export class CurrencyCodeComponent {}
