import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { StaffListComponent } from './staff-list/staff-list.component';
import { MastersService } from '../../../services/masters.service';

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
  masterService = inject(MastersService);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.repairStaffForm = this.fb.group({
      repairStaffId:[Number('0')],
      code: ['', Validators.required],
      isActive: [true, Validators.required],
      name: ['', Validators.required],
      categoryId: [],
      skillLevel: ['', [Validators.required, Validators.min(1)]],
      siteId: [Number('4')],// change to siteId
      crtByTokenID: [Number('1234')],
    });

    this.masterService.getRepairStaff()
  }

  toggleForm() {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onReset() {
    this.repairStaffForm.reset({
      active: true,
    });
  }

  onSubmit() {
    if (this.repairStaffForm.valid) {
      this.isSubmitting = true;
      console.log(this.repairStaffForm.value);
      // You can handle the form submission here (e.g., call an API).
      // After submission, reset the form or show a success message.
      this.isSubmitting = false;
      this.masterService.addStaff(this.repairStaffForm.value).subscribe({
        next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.log(err);
        },
        complete: () => {
          console.log('complete');
        },
      })

    }
  }
}
