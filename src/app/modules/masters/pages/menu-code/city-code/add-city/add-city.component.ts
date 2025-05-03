import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';
import { MastersService } from '../../../../services/masters.service';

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
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);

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

    console.log('Form Data:', this.cityForm.value);

    this.masterService.addCity(this.cityForm.value).subscribe({
      next: (response) => {
        console.log('Component added successfully:', response);
        this.sharedService.triggerRefresh();
        this.isSubmitting = false;
        this.cityForm.reset();
        this.sharedService.setSuccessMessage('City Code added successfully.');
      },
      error: (error) => {
        console.error('Error adding component:', error);
        this.isSubmitting = false;
      },
    })
  }

  onReset(): void {
    this.cityForm.reset();
  }
}
