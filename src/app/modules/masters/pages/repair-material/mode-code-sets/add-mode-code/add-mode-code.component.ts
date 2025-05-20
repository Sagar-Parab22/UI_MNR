import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
export class AddModeCodeComponent implements OnInit{
  showForm: boolean = true;
  form:FormGroup;
  isSubmitting = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  fb = inject(FormBuilder);

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      RepairCode: ['', Validators.required],
      RepairName: [''],
      RepairSetMode: [''],
      RepairSetCode: [''],
      RepairDescrption: [''],
      IsActive: [true],
      // trial: [''],
      // iron: [''],
      // grossProfit: [''],
      // doorHandle: [''],
      // doorLock: [''],
      // doorLatch: [''],
    });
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

    this.masterService.addModeCode(this.form.value).subscribe({
      next: (res: any) => {
        this.sharedService.setSuccessMessage('Mode Code Added Successfully');
        this.onReset();
        this.isSubmitting = false;
      },
      error: (err: any) => {
        // this.sharedService.setErrorMessage('Something went wrong');
        this.isSubmitting = false;
      }
    })
    
  }

  onReset(): void {
    this.form.reset({
      active: true,
    });
  }
}