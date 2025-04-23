import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OnInit } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { VendorListComponent } from '../vendor-list/vendor-list.component';

@Component({
  selector: 'app-add-vendor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, VendorListComponent],
  templateUrl: './add-vendor.component.html',
  styleUrl: './add-vendor.component.css',
})
export class AddVendorComponent {
  vendorForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.vendorForm = this.fb.group({
      vendor: ['', Validators.required],
      manufacturerName: ['', Validators.required],
      manufacturerPartNo: [''],
      openingQty: [''],
      stockInQty: [''],
      buyingPrice: [''],
      currency: [''],
      isActive: [true, Validators.required],
    });
  }

  onSubmit() {
    if (this.vendorForm.valid) {
      console.log(this.vendorForm.value);
    }
  }
}
