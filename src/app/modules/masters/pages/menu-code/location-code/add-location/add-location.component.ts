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
  selector: 'app-add-location',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    ReactiveFormsModule,
    NzIconModule,
  ],
  templateUrl: './add-location.component.html',
  styleUrl: './add-location.component.css',
})
export class AddLocationComponent {
  showForm: boolean = true;
  locationForm!: FormGroup;
  isSubmitting: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.locationForm = this.fb.group({
      code: ['', Validators.required],
      name: [''],
      longName: [''],
      frName: [''],
      active: ['yes'],
      mapComponentCode: [''],
      repairItemMapping: [''],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.locationForm.invalid) return;

    this.isSubmitting = true;

    // Simulate API call — replace with your real one
    setTimeout(() => {
      console.log('Submitted:', this.locationForm.value);
      this.isSubmitting = false;
    }, 1000);
  }

  onReset(): void {
    this.locationForm.reset({ active: 'yes' });
  }
}
