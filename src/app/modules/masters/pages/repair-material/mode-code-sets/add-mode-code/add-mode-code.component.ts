import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-add-mode-code',
  standalone: true,
  imports: [CommonModule, NzIconModule,ReactiveFormsModule],
  templateUrl: './add-mode-code.component.html',
  styleUrl: './add-mode-code.component.css',
})
export class AddModeCodeComponent {
  showForm: boolean = true;
  form:FormGroup;
  isSubmitting = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);


  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      return;
    }
    this.isSubmitting = true;
    console.log('Form Data:', this.form.value);
    
  }

  onReset(): void {
    this.form.reset({
      active: true,
    });
  }
}