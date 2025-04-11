import { Component } from '@angular/core';
import { AddVendorComponent } from '../add-vendor/add-vendor.component';

@Component({
  selector: 'app-add-inventory',
  standalone: true,
  imports: [AddVendorComponent],
  templateUrl: './add-inventory.component.html',
  styleUrl: './add-inventory.component.css',
})
export class AddInventoryComponent {}
