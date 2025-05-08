import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { ListCountryComponent } from '../list-country/list-country.component';
import { MastersService } from '../../../../services/masters.service';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';

@Component({
  selector: 'app-add-country',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    ListCountryComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './add-country.component.html',
  styleUrl: './add-country.component.css',
})
export class AddCountryComponent {
  showForm: boolean = true;
  countryForm!: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);


  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.countryForm = this.fb.group({
      ID:[0],
      Code: ['', Validators.required],
      Name: ['', Validators.required],
      IsActive: [true],
      CrtByTokenID: [Number(sessionStorage.getItem('userTokenID'))],
      MdByTokenID: [null],
      MdDate: [null],
    });
    
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  // onSubmit(): void {
  //   if (this.countryForm.invalid) {
  //     return;
  //   }

  //   this.isSubmitting = true;
  //   // Simulate an API call or logic here
  //   setTimeout(() => {
  //     console.log('Form Data:', this.countryForm.value);
  //     this.isSubmitting = false;
  //   }, 1000);
  // }

  onSubmit(): void {
    if (this.countryForm.valid) {
      this.masterService.addCountry(this.countryForm.value).subscribe({
        next: (response) => {
          console.log('Country added successfully:', response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.countryForm.reset();
          this.sharedService.setSuccessMessage('Country Code added successfully.');
        },
      });
    } else {
      console.log('Form is invalid');
    }
    this.masterService.viewCountry();
  }

  onReset(): void {
    this.countryForm.reset();
  }
}
