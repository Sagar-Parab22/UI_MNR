import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AddModeCodeComponent } from './add-mode-code/add-mode-code.component';
import { NzIconModule } from 'ng-zorro-antd/icon';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ModeCodeSetListComponent } from './mode-code-set-list/mode-code-set-list.component';

@Component({
  selector: 'app-mode-code-sets',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    ModeCodeSetListComponent,
  ],
  templateUrl: './mode-code-sets.component.html',
  styleUrl: './mode-code-sets.component.css',
})
export class ModeCodeSetsComponent {
  repairForm!: FormGroup;
  isPanelOpen = true;
  isSubmitting = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.repairForm = this.fb.group({
      materialCode: ['', Validators.required],
      materialName: ['', Validators.required],
      modeRequired: ['', Validators.required],
      boxRequired: ['', Validators.required],
      partRequired: ['', Validators.required],
      active: ['Yes', Validators.required],
    });
  }

  toggleForm(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }

  onReset(): void {
    this.repairForm.reset({
      active: 'Yes',
    });
  }

  onSubmit(): void {
    if (this.repairForm.valid) {
      this.isSubmitting = true;
      const formData = this.repairForm.value;
      console.log('Submitted:', formData);
      // Handle API call or logic here
      this.isSubmitting = false;
    }
  }
}
