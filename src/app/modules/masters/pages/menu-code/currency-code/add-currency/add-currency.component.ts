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
  selector: 'app-add-currency',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './add-currency.component.html',
  styleUrl: './add-currency.component.css',
})
export class AddCurrencyComponent {
  showForm: boolean = true;
  currencyForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.currencyForm = this.fb.group({
      currencyCode: ['', Validators.required],
      currencyName: ['', Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.currencyForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    // Simulate an API call or logic here
    setTimeout(() => {
      console.log('Form Data:', this.currencyForm.value);
      this.isSubmitting = false;
    }, 1000);
  }

  onReset(): void {
    this.currencyForm.reset();
  }
}
