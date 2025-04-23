import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InventoryDebitComponent } from "./inventory-debit/inventory-debit.component";
import { InventoryCreditComponent } from "./inventory-credit/inventory-credit.component";

@Component({
  selector: 'app-debit-credit',
  standalone: true,
  imports: [CommonModule, InventoryDebitComponent, InventoryCreditComponent],
  templateUrl: './debit-credit.component.html',
  styleUrl: './debit-credit.component.css'
})
export class DebitCreditComponent {


  tabs = [
    { label: 'Debit' },
    { label: 'Credit' },
    // { label: 'Operator Mapping' },
    // { label: 'Repair staff' }
  ];
  
  activeTab = 0;

  constructor(private route:ActivatedRoute) { 
    console.log(this.route.snapshot.url)
  }

}
