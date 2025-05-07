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
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  locationId: string;
  operationType: string;
  locationData:any;
  constructor(private fb: FormBuilder) {}



  ngOnInit(): void {
  const isEditMode = this.route.snapshot.params['id'] ? true : false;

    this.locationForm = this.fb.group({
      Code: ['', Validators.required],
      Name: [''],
      LongName: [''],
      IsActive: [true],
      componentsIds: [''],
      repairIds: [''],
      ...getAuditFields(this.fb, isEditMode ? 'edit' : 'create').controls,
    });

    this.route.queryParams.subscribe(params => {
      this.locationId = params['id'];
      if(Number(this.locationId) > 0 ){
        this.operationType = 'Edit';
        
        this.masterService.viewComponentById(this.locationId).subscribe(
          (data: any) => {
            this.locationData = data[0];
            this.locationForm.patchValue(data[0]);
            console.log(this.locationData);
          },
          (error) => {
            console.error('Error fetching component data:', error);
          }
        );
      }
      else{
        this.operationType = 'Add';
      }
    });

    this.masterService.getMapList();
    this.masterService.getRepairItemList();
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.locationForm.invalid) return;

    this.isSubmitting = true;
    if(this.operationType == 'Add'){
    this.masterService
      .addLocation(this.locationForm.value)
      .subscribe({
        next: (response) => {
          console.log('Location added successfully:', response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.locationForm.reset();
          this.sharedService.setSuccessMessage('Location Code added successfully.');
          this.masterService.getLocation();
        },
        error: (error) => {
          console.error('Error adding component:', error);
          this.isSubmitting = false;
        },
      })}
      else{
        this.masterService.updateLocation( this.locationForm.value).subscribe({
          next: (response) => {
            
            console.log('Location updated successfully:', response);
            this.sharedService.triggerRefresh();
            this.isSubmitting = false;
            this.locationForm.reset();
            this.sharedService.setSuccessMessage('Location Code updated successfully.');
          },
        })
      }
  }

  onReset(): void {
    this.locationForm.reset({ IsActive: 'yes' });
  }
}
