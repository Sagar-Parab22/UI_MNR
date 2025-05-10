import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-inventory-files',
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: './inventory-files.component.html',
  styleUrl: './inventory-files.component.css',
})
export class InventoryFilesComponent {
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  inventoryForm: FormGroup;
  selectedFileName: string = '';
  showForm: boolean = true;
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  sparesService = inject(SparesService);
  
  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }
  createForm(): void {
    this.inventoryForm = this.fb.group({
      poNumber: ['', Validators.required],
      grNumber: ['', Validators.required],
      remark: [''],
      files: [''],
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
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      this.fileUploaded = input.files[0];
      this.isFileSelected = true;
      this.inventoryForm.get('files')?.setValue(input.files[0]);
    } else {
      this.selectedFileName = '';
      this.isFileSelected = false;
      this.fileUploaded = null;
      this.inventoryForm.get('files')?.setValue(null);
    }
  }

  onReset(): void {
    this.inventoryForm.reset();
    this.selectedFileName = '';
    this.isFileSelected = false;
    this.fileUploaded = null;
  }

  onSubmit(): void {
    if (this.inventoryForm.invalid || !this.fileUploaded) return;

    const formData = new FormData();
    formData.append('poNumber', this.inventoryForm.get('poNumber')?.value);
    formData.append('grNumber', this.inventoryForm.get('grNumber')?.value);
    formData.append('remark', this.inventoryForm.get('remark')?.value);
    formData.append('files', this.fileUploaded);

    try {
      this.sparesService.uploadInventory(formData).toPromise();
      alert('File uploaded successfully.');
      this.onReset();
    } catch (error) {
      console.error('File upload failed:', error);
      alert('File upload failed. Please try again.');
    }
  }
}
