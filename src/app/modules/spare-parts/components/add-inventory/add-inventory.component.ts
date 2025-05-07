import { Component, inject } from '@angular/core';
import { AddVendorComponent } from '../add-vendor/add-vendor.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { SparesService } from '../../services/spares.service';
import { InventoryService } from '../../services/inventory.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-inventory',
  standalone: true,
  imports: [AddVendorComponent, ReactiveFormsModule],
  templateUrl: './add-inventory.component.html',
  styleUrl: './add-inventory.component.css',
})
export class AddInventoryComponent {
  inventoryForm!: FormGroup;

  SparesService =  inject(SparesService)
  InventoryService =  inject(InventoryService)
  router = inject(Router)

  

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.inventoryForm = this.fb.group({
      PartNo: ['', Validators.required],
      PartDescription: ['', Validators.required],
      CedexCode: ['', Validators.required],
      isRefrigerant: [true],
      GasType: ['', Validators.required],
      MaxQuantity: [],
      isConsumable: [true],
    });
  }

  submit(){
    if (this.inventoryForm.valid) {
      this.InventoryService.setInventoryData(this.inventoryForm.value);
      this.InventoryService.currentVendorsData.subscribe((vendors:any) => {
        const combinedData = { inventory: this.inventoryForm.value, vendors };
        this.SparesService.sendInventoryData(combinedData).subscribe(
          (response:any) => {
            console.log('Data sent successfully:', response);
            // this.router.navigate(['']);
          }
        );
      });
    } 
   }
}
