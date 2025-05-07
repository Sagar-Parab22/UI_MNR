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
import { MultiSelectDropdownComponent } from '../../../../../../shared/components/multi-select-dropdown/multi-select-dropdown.component';

@Component({
  selector: 'app-add-location',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    ReactiveFormsModule,
    NzIconModule,
    MultiSelectDropdownComponent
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
  select_id: any

  repairForm: FormGroup;

  selectedRepairInfo: any[] = [];


  constructor(private fb: FormBuilder) {
    this.repairForm = this.fb.group({
      repairIds: [[], Validators.required]
    });
  }

  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params['id'] ? true : false;
  
      this.locationForm = this.fb.group({
        Code: ['', Validators.required],
        Name: [''],
        LongName: [''],
        IsActive: [true],
        componentIds: [''],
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
      this.masterService.getcomponentList();
    }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onSubmit(): void {
    if (this.locationForm.invalid) {
      return;
    }

    this.isSubmitting = true;

    console.log('Form Data:', this.locationForm.value);
    if(this.operationType == 'Add'){
    this.masterService.addLocation(this.locationForm.value).subscribe({
      next: (response) => {
        console.log('Component added successfully:', response);
        this.sharedService.triggerRefresh();
        this.isSubmitting = false;
        this.locationForm.reset();
        this.sharedService.setSuccessMessage('Component Code added successfully.');
      },
      error: (error) => {
        console.error('Error adding component:', error);
        this.isSubmitting = false;
      },
    })}
    else{
      this.masterService.updateLocation( this.locationForm.value).subscribe({
        next: (response) => {
          
          console.log('Component updated successfully:', response);
          this.sharedService.triggerRefresh();
          this.isSubmitting = false;
          this.locationForm.reset();
          this.sharedService.setSuccessMessage('Component Code updated successfully.');
        },
      })
    }
  }

  onReset(): void {
    this.locationForm.reset({ IsActive: 'yes' });
  }

  userBaseChange(event: any) {
    this.select_id = event
  }

  repairTypeChanged(selectedOptions: any[]): void {
    debugger
    this.selectedRepairInfo = selectedOptions;
  }
}
