import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { CodeCostListComponent } from './code-cost-list/code-cost-list.component';

@Component({
  selector: 'app-code-cost',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    CodeCostListComponent,
  ],
  templateUrl: './code-cost.component.html',
  styleUrl: './code-cost.component.css',
})
export class CodeCostComponent {
  repairForm!: FormGroup;
  isPanelOpen = true;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.repairForm = this.fb.group({
      materialCode: ['', Validators.required],
      materialName: ['', Validators.required],
      currency: ['', Validators.required],
      cost: ['', [Validators.required, Validators.min(0)]],
      active: ['Yes', Validators.required],
    });
  }

  toggleForm() {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onSubmit(): void {
    if (this.repairForm.valid) {
      console.log('Form Submitted:', this.repairForm.value);
      // Here you can call a service to send data to the backend
    } else {
      console.warn('Form is invalid');
      this.repairForm.markAllAsTouched(); // Trigger validation messages
    }
  }

  onReset(): void {
    this.repairForm.reset({
      active: 'Yes', // Default value for radio
    });
  }
}
