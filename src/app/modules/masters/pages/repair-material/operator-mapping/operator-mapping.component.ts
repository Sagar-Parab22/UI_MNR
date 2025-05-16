import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SharedDataService } from '../../../../../shared/service/shared-data.service';
import { MastersService } from '../../../services/masters.service';

@Component({
  selector: 'app-operator-mapping',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './operator-mapping.component.html',
  styleUrl: './operator-mapping.component.css'
})
export class OperatorMappingComponent {
  operatorMappingForm!: FormGroup;
  isPanelOpen = true;
  isSubmitting = false;
  operationType: string = 'Add';
  operatorList: any[] = [];
  repairList: any[] = [];
  mappedRows: any[] = [];
  private masterService = inject(MastersService);
  private sharedService = inject(SharedDataService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.operatorMappingForm = this.fb.group({
      OperatorCode: ['', Validators.required],
      RepairCode: ['', Validators.required],
      ISOSize: ['', Validators.required],
      DepoSize: ['', Validators.required],
      ModeCodeOperator: ['']
    });

    // this.route.queryParams.subscribe(params => {
    //   const mappingId = Number(params['id']);
    //   if (mappingId > 0) {
    //     this.operationType = 'Edit';
    //     this.masterService.viewOperatorMappingById(mappingId).subscribe(
    //       (data: any) => {
    //         this.mappedRows = data.mappings;
    //         this.operatorMappingForm.patchValue(data.form);
    //       },
    //       (err) => console.error('Failed to fetch mapping:', err)
    //     );
    //   }
    // });

    //this.masterService.getOperatorList().subscribe(list => this.operatorList = list);
    this.masterService.getRepairList().subscribe(list => this.repairList = list);
  }

  toggleForm(): void {
    this.isPanelOpen = !this.isPanelOpen;
  }

  addMappingRow(): void {
    if (this.operatorMappingForm.invalid) return;

    const formValue = this.operatorMappingForm.value;
    const newRow = {
      ModeCodeOperator: `${formValue.OperatorCode} / ${formValue.ISOSize} + ${formValue.DepoSize}`,
      ISOSize: formValue.ISOSize,
      DepoSize: formValue.DepoSize
    };
    this.mappedRows.push(newRow);
    this.operatorMappingForm.patchValue({ ModeCodeOperator: newRow.ModeCodeOperator });
  }

  removeRow(index: number): void {
    this.mappedRows.splice(index, 1);
  }

  onSave(): void {
    if (this.mappedRows.length === 0) return;

    const payload = {
      mappings: this.mappedRows,
      formData: this.operatorMappingForm.value
    };

    this.isSubmitting = true;
  //   this.masterService.saveOperatorMappings(payload).subscribe({
  //     next: (res) => {
  //       this.sharedService.setSuccessMessage('Mappings saved successfully.');
  //       this.isSubmitting = false;
  //       this.operatorMappingForm.reset();
  //       this.mappedRows = [];
  //     },
  //     error: (err) => {
  //       console.error('Save failed:', err);
  //       this.isSubmitting = false;
  //     }
  //   });
  // }

  // onReset(): void {
  //   this.operatorMappingForm.reset();
  //   this.mappedRows = [];
  // }
  }
}
