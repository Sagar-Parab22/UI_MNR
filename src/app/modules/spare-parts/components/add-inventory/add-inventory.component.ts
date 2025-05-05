import { Component } from '@angular/core';
import { AddVendorComponent } from '../add-vendor/add-vendor.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-add-inventory',
  standalone: true,
  imports: [AddVendorComponent, ReactiveFormsModule],
  templateUrl: './add-inventory.component.html',
  styleUrl: './add-inventory.component.css',
})
export class AddInventoryComponent {
  inventoryForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.inventoryForm = this.fb.group({
      partCode: ['', Validators.required],
      partName: ['', Validators.required],
      partDescription: ['', Validators.required],
      cedexCode: ['', Validators.required],
      isRefrigerant: [true],
      gasType: ['', Validators.required],
      minQuantity: [''],
      isConsumable: [true],
    });
  }

  submit(){
    this.inventoryForm.value
  }
}
