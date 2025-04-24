import { Component, ElementRef, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-upload-stock',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './upload-stock.component.html',
  styleUrl: './upload-stock.component.css',
})
export class UploadStockComponent {
  form: FormGroup;
  selectedFileName: string = '';
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      site: [{ value: 'FRLYNSC/Lyon', disabled: true }],
      operator: [''],
      file: [null, Validators.required],
    });
  }

  FileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.selectedFileName = file.name;
      this.form.patchValue({ file });
      this.form.get('file')?.updateValueAndValidity();
    }
  }

  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);
    }
  }

  onReset(): void {
    this.form.reset({
      site: { value: 'FRLYNSC/Lyon', disabled: true },
      operator: '',
      file: null,
    });
    this.selectedFileName = '';
  }
}
