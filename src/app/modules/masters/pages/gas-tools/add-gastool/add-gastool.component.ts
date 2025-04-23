import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, RequiredValidator, Validators } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { GasTools } from '../../../models/add-gastools.interface';

@Component({
  selector: 'app-add-gastool',
  standalone: true,
  imports: [CommonModule, NzButtonModule, FormsModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './add-gastool.component.html',
  styleUrl: './add-gastool.component.css',
})
export class AddGastoolComponent implements OnInit {

  gasToolsForm!: FormGroup;
  showForm: boolean = true;
  selectedDateTime: string = ''; // Variable to store the selected datetime
  fb = inject(FormBuilder);

  ngOnInit(): void {
    this.gasToolsForm = this.fb.group({
      description: ['', Validators.required],
      nsseries: [''],
      nPiece: [''],
      roleModel: [''],
      loud: [''],
      controlDate: [''],
      dateOfPurchase: ['']
    });
  }
  onSubmit() {

    if (this.gasToolsForm.invalid) {
      this.gasToolsForm.markAllAsTouched();
      return;
    }

  }
  onReset() {
    throw new Error('Method not implemented.');
  }

  // Method to handle the change event when the datetime is modified
  onChange(event: any): void {
    console.log('Selected DateTime:', this.selectedDateTime);
    // You can also perform any other logic you need when the datetime is changed.
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
