import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ListCountryComponent } from '../list-country/list-country.component';

@Component({
  selector: 'app-add-country',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    ListCountryComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './add-country.component.html',
  styleUrl: './add-country.component.css',
})
export class AddCountryComponent {
  showForm: boolean = true;
  countryForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.countryForm = this.fb.group({
      countryCode: ['', Validators.required],
      countryName: ['', Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.countryForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    // Simulate an API call or logic here
    setTimeout(() => {
      console.log('Form Data:', this.countryForm.value);
      this.isSubmitting = false;
    }, 1000);
  }

  onReset(): void {
    this.countryForm.reset();
  }
}
