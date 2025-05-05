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
import { getAuditFields } from '../../../../../../shared/utils/form.utils';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-component',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
  ],
  templateUrl: './add-component.component.html',
  styleUrl: './add-component.component.css',
})
export class AddComponentComponent {
  showForm: boolean = true;
  componentForm!: FormGroup;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  componentId: string;


  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {

    const isEditMode = this.route.snapshot.params['id'] ? true : false;

    this.componentForm = this.fb.group({
      code: ['', Validators.required],
      name: ['', Validators.required],
      longName: [''],
      // frName: [''],
      isActive: [true],
      ...getAuditFields(this.fb, isEditMode ? 'edit' : 'create').controls,
    });

    this.route.queryParams.subscribe(params => {
      this.componentId = params['id'];
    });
  }
  
  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.componentForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    console.log('Form Data:', this.componentForm.value);

    this.masterService.addComponent(this.componentForm.value).subscribe({
      next: (response) => {
        console.log('Component added successfully:', response);
        this.sharedService.triggerRefresh();
        this.isSubmitting = false;
        this.componentForm.reset();
        this.sharedService.setSuccessMessage('Component Code added successfully.');
      },
      error: (error) => {
        console.error('Error adding component:', error);
        this.isSubmitting = false;
      },
    })
  }

  onReset(): void {
    this.componentForm.reset({ active: 'yes' });
  }
}
