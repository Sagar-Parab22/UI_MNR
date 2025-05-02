import { Component, inject } from '@angular/core';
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
import { MastersService } from '../../../../services/masters.service';
import { SharedDataService } from '../../../../../../shared/service/shared-data.service';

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
  componentCodeList: { code: string; name: string }[] = [];
  repairItemMappingList: { code: string; name: string }[] = [];
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.locationForm = this.fb.group({
      code: ['', Validators.required],
      name: [''],
      longName: [''],
      //frName: [''],
      isActive: ['yes'],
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

    this.masterService
      .addLocation(this.locationForm.value)
      .subscribe({
        next: (response) => {
        //  console.log('Component added successfully:', response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.locationForm.reset();
        },
        error: (error) => {
          console.error('Error adding component:', error);
          this.isSubmitting = false;
        },
      });
  }

  onReset(): void {
    this.locationForm.reset({ active: 'yes' });
  }
}
