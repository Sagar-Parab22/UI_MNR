import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { StaffListComponent } from './staff-list/staff-list.component';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    StaffListComponent,
  ],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css',
})
export class StaffComponent {
  repairStaffForm: FormGroup;
  isPanelOpen = true;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.repairStaffForm = this.fb.group({
      staffCode: ['', Validators.required],
      active: ['yes', Validators.required],
      staffName: ['', Validators.required],
      staffCategory: ['', Validators.required],
      skillLevel: ['', [Validators.required, Validators.min(1)]],
    });
  }

  toggleForm() {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onReset() {
    this.repairStaffForm.reset({
      active: 'yes',
    });
  }

  onSubmit() {
    if (this.repairStaffForm.valid) {
      this.isSubmitting = true;
      console.log(this.repairStaffForm.value);
      // You can handle the form submission here (e.g., call an API).
      // After submission, reset the form or show a success message.
      this.isSubmitting = false;
    }
  }
}
