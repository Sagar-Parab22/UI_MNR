import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-inventory-files',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './inventory-files.component.html',
  styleUrl: './inventory-files.component.css',
})
export class InventoryFilesComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  inventoryForm!: FormGroup;
  selectedFileName: string = '';
  showForm: boolean = true;

  constructor(private fb: FormBuilder) {
    this.createForm();
  }

  createForm(): void {
    this.inventoryForm = this.fb.group({
      poNumber: ['', Validators.required],
      grNumber: ['', Validators.required],
      remark: [''],
      file: [null, Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  FileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (file) {
      this.selectedFileName = file.name;
      this.inventoryForm.patchValue({ file });
      this.inventoryForm.get('file')?.updateValueAndValidity();
    }
  }

  onReset(): void {
    this.inventoryForm.reset();
    this.selectedFileName = '';
  }

  onSubmit(): void {
    if (this.inventoryForm.valid) {
      const formData = new FormData();
      formData.append('poNumber', this.inventoryForm.value.poNumber);
      formData.append('grNumber', this.inventoryForm.value.grNumber);
      formData.append('remark', this.inventoryForm.value.remark);
      formData.append('file', this.inventoryForm.value.file);

      console.log('Submitting inventory form:', formData);
      // You can now POST this formData to your API
    }
  }
}
