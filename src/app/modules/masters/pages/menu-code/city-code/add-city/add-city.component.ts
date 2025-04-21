import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-city',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './add-city.component.html',
  styleUrl: './add-city.component.css',
})
export class AddCityComponent {
  showForm: boolean = true;
  cityForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.cityForm = this.fb.group({
      countryCodeCity: ['', Validators.required],
      cityCode: ['', Validators.required],
      cityName: ['', Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.cityForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    // Simulate an API call or logic here
    setTimeout(() => {
      console.log('Form Data:', this.cityForm.value);
      this.isSubmitting = false;
    }, 1000);
  }

  onReset(): void {
    this.cityForm.reset();
  }
}
