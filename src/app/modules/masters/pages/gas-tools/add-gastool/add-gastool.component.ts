import { Component, inject, OnInit } from '@angular/core';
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
import { GasTools } from '../../../models/gas-tools/add-gastools.interface';
import { MastersService } from '../../../services/masters.service';

@Component({
  selector: 'app-add-gastool',
  standalone: true,
  imports: [
    CommonModule,
    NzButtonModule,
    FormsModule,
    NzIconModule,
    ReactiveFormsModule,
  ],
  templateUrl: './add-gastool.component.html',
  styleUrl: './add-gastool.component.css',
})
export class AddGastoolComponent {
  gasToolForm: FormGroup;
  showForm: boolean = true;

  masterService = inject(MastersService);

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
  }

  // Initialize the form group
  initForm(): void {
    this.gasToolForm = this.fb.group({
      description: [''],
      nsSeries: [''],
      npiece: ['All', Validators.required],
      roleModel: ['', Validators.required],
      loud: [''],
      controlDate: [''],
      dateOfPurchase: [''],
      isActive:[true],
      crtByTokenID: [Number(sessionStorage.getItem('userTokenID'))],
      mdByTokenID: [null],
      mdDate: [null],
    });
  }

  // Toggle the form visibility
  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  // Handle form submission
  onSubmit(): void {
    if (this.gasToolForm.valid) {
      //console.log('Form Submitted:', this.gasToolForm.value);
      this.masterService.addGasTools(this.gasToolForm.value).subscribe({
        next: (res: any) => {
          console.log(res);
        },
        error: (err: any) => {
          console.log(err);
        },
      });
    } else {
      console.log('Form is invalid');
    }
  }



  onRadioChange(event: Event) {
    const value = (event.target as HTMLInputElement).value === 'true';
    this.gasToolForm.get('isActive')?.setValue(value);
  }

  // Reset form fields
  onReset(): void {
    this.gasToolForm.reset();
  }
}
