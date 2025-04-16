import { Component } from '@angular/core';
import { ListContractComponent } from './list-contract/list-contract.component';

@Component({
  selector: 'app-contract',
  standalone: true,
  imports: [ListContractComponent],
  templateUrl: './contract.component.html',
  styleUrl: './contract.component.css',
})
export class ContractComponent {}
