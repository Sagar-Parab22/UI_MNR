import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { CodeCostListComponent } from './code-cost-list/code-cost-list.component';
import { SharedDataService } from '../../../../../shared/service/shared-data.service';
import { MastersService } from '../../../services/masters.service';
import { ActivatedRoute, Router } from '@angular/router';
import { getAuditFields } from '../../../../../shared/utils/form.utils';
 
@Component({
  selector: 'app-code-cost',
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    CodeCostListComponent,
  ],
  templateUrl: './code-cost.component.html',
  styleUrl: './code-cost.component.css',
})
export class CodeCostComponent {
  repairForm!: FormGroup;
  isPanelOpen = true;
  isSubmitting: boolean = false;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  route = inject(ActivatedRoute);
  operationType: string;
  codeCostId:any;
  codeCost:any;
 
  constructor(private fb: FormBuilder , private router:Router) {}
 
  ngOnInit(): void {
    const isEditMode = this.route.snapshot.params['id'] ? true : false;
     
    this.repairForm = this.fb.group({
      Id: [0],
      Code: ['', {
        validators: [Validators.required, Validators.maxLength(3)],
        asyncValidators: [],
        updateOn: 'blur'
      }],
      Name: ['', Validators.required],
      CurrencyID: [null, Validators.required],
      LongName: [''],
      Amount: ['', [Validators.required, Validators.min(0)]],
      Active: [true],
      SiteID: ['4'],
      CrtByTokenID: [0],
      ...getAuditFields(this.fb, isEditMode ? 'edit' : 'create').controls,
    });
 
    this.route.queryParams.subscribe(params => {
      this.codeCostId = params['id'];
      if(Number(this.codeCostId) > 0 ){
        this.operationType = 'Edit';

        this.masterService.viewCodeCostById(this.codeCostId).subscribe(
          (data: any) => {
            this.codeCost = data[0];
            this.repairForm.patchValue(
              {
                Id: Number(this.codeCostId),
                Code: data[0].Code,
                Name: data[0].Name,
                CurrencyID: data[0].CurrencyId,
                Amount: data[0].Amount,
                Active: data[0].Active,
              }
            );
            console.log(this.codeCost);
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
 
    this.masterService.getCurrencyLists();
    this.masterService.viewCodeCost();
 
  }
 
 
 
  checkCode(event: any): void {
 
    const code = event.target.value?.trim();
 
    if (!code) return;
 
 
 
    this.masterService.viewCodeCost().subscribe({
 
      next: (response: any[]) => {
 
        const existingCode = response.find(item =>
 
          item.Code.toLowerCase() === code.toLowerCase() &&
 
          item.ID !== this.repairForm.get('ID')?.value
 
        );
 
       
 
        if (existingCode) {
 
          this.repairForm.get('Code')?.setErrors({ duplicate: true });
        } else {
 
          this.repairForm.get('Code')?.setErrors(null);
        }
 
      },
 
      error: (error) => {
 
        console.error('Error checking code:', error);
 
      }
 
    });
 
  }
 
 
 
  toggleForm() {
    this.isPanelOpen = !this.isPanelOpen;
  }
   
    onSubmit(): void {
      if (this.repairForm.invalid) {
        return;
      };
 
      this.isSubmitting = true;
      if(this.operationType == 'Add'){
      this.masterService
        .addCodeCost(this.repairForm.value)
        .subscribe({
          next: (response) => {
            console.log('Code Cost added successfully:', response);
            this.sharedService.triggerRefresh();
            this.isSubmitting = false;
            this.repairForm.reset();
            this.sharedService.setSuccessMessage(' Code Cost added successfully.');
          },
          error: (error) => {
            console.error('Error adding component:', error);
            this.isSubmitting = false;
          },
        })}
        else{
           debugger
          this.masterService.updateCodeCost( this.repairForm.value).subscribe({
            next: (response) => {
              debugger
               
              console.log('Location updated successfully:', response);
              this.sharedService.triggerRefresh();
              this.isSubmitting = false;
              this.repairForm.reset();
              this.sharedService.setSuccessMessage(' Code Cost updated successfully.');
              this.router.navigate(['masters/repair-material']);
            },
          })
        }
    }
 
    onCancel(): void {
      this.repairForm.reset({ IsActive: true});
      this.router.navigate(['masters/repair-material']);
    }
 
  onReset(): void {
    this.repairForm.reset({
      IsActive: true, // Default value for radio
    });
  }
}
 