import { Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SparesService } from '../../../services/spares.service';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

interface Site {
  disabled: boolean;
  group: string | null;
  selected: boolean;
  text: string;
  value: string;
}

interface Operator {
  disabled: boolean;
  group: string | null;
  selected: boolean;
  text: string;
  value: string;
}

@Component({
  selector: 'app-upload-stock',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './upload-stock.component.html',
  styleUrl: './upload-stock.component.css',
})
export class UploadStockComponent implements OnInit {
  form: FormGroup;
  selectedFileName: string = '';
  siteList: Site[] = [];
  operatorList: Operator[] = [];
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;

  SparesService = inject(SparesService)  

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      site: ['', Validators.required],
      operator: ['', Validators.required],
      file: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.getSiteList();
    this.getOperatorList();
  }

  FileInput(): void {
    this.fileInput.nativeElement.click();
  }

  getSiteList(): void {
    this.SparesService.getSiteList().subscribe({
      next: (data: Site[]) => {
        this.siteList = data;
      },
      error: (error) => {
      }
    });
  }

  getOperatorList(): void {
    this.SparesService.getOperatorList().subscribe({
      next: (data: Operator[]) => {
        this.operatorList = data;
      }
    });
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
      site: '',
      operator: '',
      file: null,
    });
    this.selectedFileName = '';
  }
}
