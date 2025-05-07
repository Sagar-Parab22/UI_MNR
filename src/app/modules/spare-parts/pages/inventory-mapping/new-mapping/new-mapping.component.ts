import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

interface PartData {
  partCode: string;
  cedexCode: string;
  vendor: string;
  buyingPrice: number;
  closingQuality: number;
  currency: string;
}

@Component({
  selector: 'app-new-mapping',
  standalone: true,
  imports: [NzIconModule, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './new-mapping.component.html',
  styleUrl: './new-mapping.component.css',
})
export class NewMappingComponent {
  showForm: boolean = true;
  mappingForm: FormGroup;


  operators = [{ code: 'MSK', name: 'MSK/MAERSKLINE' }];
  partCodes = [{ code: 'DDLH96', description: 'Dry Door LH 9.6\'MRP', price: 4.83, currency: 'EUR/EURO' }];
  inventories = [{ code: '89900', value: '89900/565675567877' }];

  tableData: PartData[] = [{
    partCode: '565675567877',
    cedexCode: '89900',
    vendor: 'ARC',
    buyingPrice: 10,
    closingQuality: 10,
    currency: 'USD/US Dollars'
  }];

  constructor(private fb: FormBuilder) { }

  ngOnInit() {
    this.initForm();
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  initForm() {
    this.mappingForm = this.fb.group({
      site: [{ value: 'FRLYNSC/Lyon', disabled: true }],
      operator: ['MSK/MAERSKLINE', Validators.required],
      partCode: ['DDLH96', Validators.required],
      partDescription: [{ value: 'Dry Door LH 9.6\'MRP', disabled: true }],
      partPrice: [{ value: 4.83, disabled: true }],
      partCurrency: [{ value: 'EUR/EURO', disabled: true }],
      inventaire: ['89900/565675567877', Validators.required]
    });

    // Listen for changes on the part code to update related fields
    // this.mappingForm.get('partCode').valueChanges.subscribe(code => {
    //   const selectedPart = this.partCodes.find(part => part.code === code);
    //   if (selectedPart) {
    //     this.mappingForm.patchValue({
    //       partDescription: selectedPart.description,
    //       partPrice: selectedPart.price,
    //       partCurrency: selectedPart.currency
    //     });
    //   }
    // });
  }

  onSubmit() {
    if (this.mappingForm.valid) {
      const formValue = {
        ...this.mappingForm.getRawValue() // Gets values from disabled controls too
      };
      
      console.log('Form submitted:', formValue);
      // Here you would typically call a service to save the data
      // this.inventoryService.saveInventory(formValue).subscribe(...)
      
      // Display success message or redirect
      alert('Form submitted successfully!');
    } else {
      // Mark all fields as touched to trigger validation messages
      Object.keys(this.mappingForm.controls).forEach(key => {
        const control = this.mappingForm.get(key);
      });
    }
  }

  resetForm() {
    this.mappingForm.reset();
    this.initForm(); // Re-initialize with default values
  }
 
  
}
