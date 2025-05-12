import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';

interface PartData {
  partCode: string;
  cedexCode: string;
  vendor: string;
  buyingPrice: number;
  closingQuality: number;
  currency: string;
}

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

interface PartCode {
  code: string;
  description: string;
  price: number;
  currency: string;
}

interface Inventory {
  code: string;
  value: string;
}

@Component({
  selector: 'app-new-mapping',
  standalone: true,
  imports: [NzIconModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './new-mapping.component.html',
  styleUrl: './new-mapping.component.css',
})
export class NewMappingComponent implements OnInit {
  showForm: boolean = true;
  mappingForm!: FormGroup;
  SparesService = inject(SparesService);

  siteList: Site[] = [];
  operatorList: Operator[] = [];
  partCodeList: PartCode[] = [];

  inventories: Inventory[] = [{ code: '89900', value: '89900/565675567877' }];

  tableData: PartData[] = [{
    partCode: '565675567877',
    cedexCode: '89900',
    vendor: 'ARC',
    buyingPrice: 10,
    closingQuality: 10,
    currency: 'USD/US Dollars'
  }];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
    this.setupFormListeners();
    this.getSiteList();
    this.getOperatorList();
    this.getpartcodeList();
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  getSiteList(): void {
    this.SparesService.getSiteList().subscribe({
      next: (data: Site[]) => {
        this.siteList = data;
      },
      error: (error) => {
        console.error('Error fetching site list:', error);
      }
    });
  }

  getOperatorList(): void {
    this.SparesService.getOperatorList().subscribe({
      next: (data: Operator[]) => {
        this.operatorList = data;
      },
      error: (error) => {
        console.error('Error fetching operator list:', error);
      }
    });
  }

  getpartcodeList(): void {
    this.SparesService.getPartCodeList().subscribe({
      next: (data: PartCode[]) => {
        this.partCodeList = data;
      },
      error: (error) => {
        console.error('Error fetching operator list:', error);
      }
    });
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  private initForm(): void {
    this.mappingForm = this.fb.group({
      site: ['', Validators.required],
      operator: ['', Validators.required],
      partCode: ['', Validators.required],
      partDescription: [''],
      partPrice: [0],
      partCurrency: [''],
      inventaire: ['', Validators.required]
    });
  }

  private setupFormListeners(): void {
    this.mappingForm.get('partCode')?.valueChanges.subscribe(code => {
      const selectedPart = this.partCodeList.find(part => part.code === code);
      if (selectedPart) {
        this.mappingForm.patchValue({
          partDescription: selectedPart.description,
          partPrice: selectedPart.price,
          partCurrency: selectedPart.currency
        });
      }
    });
  }

  onSubmit(): void {
    if (this.mappingForm.valid) {
      const formValue = this.mappingForm.getRawValue();
      console.log('Form submitted:', formValue);
      // TODO: Implement service call
      alert('Form submitted successfully!');
    } else {
      this.markFormGroupTouched(this.mappingForm);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  resetForm(): void {
    this.mappingForm.reset({
      site: '',
      operator: '',
      partCode: '',
      partDescription: '',
      partPrice: 0,
      partCurrency: '',
      inventaire: ''
    });
  }
}
