import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-component',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
  ],
  templateUrl: './add-component.component.html',
  styleUrl: './add-component.component.css',
})
export class AddComponentComponent {
  showForm: boolean = true;
  componentForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.componentForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      longName: [''],
      frName: [''],
      active: ['yes', Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.componentForm.invalid) {
      return;
    }

    this.isSubmitting = true;
    // Simulate API call or logic
    setTimeout(() => {
      console.log('Form Data:', this.componentForm.value);
      this.isSubmitting = false;
    }, 1000);
  }

  onReset(): void {
    this.componentForm.reset({ active: 'yes' });
  }
}
