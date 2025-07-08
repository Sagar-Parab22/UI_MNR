// import { Component } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
// import { MultiSelectDropdownComponent } from './multi-select-dropdown.component';

// @Component({
//   selector: 'app-multi-select-demo',
//   standalone: true,
//   imports: [CommonModule, FormsModule, ReactiveFormsModule, MultiSelectDropdownComponent],
//   template: `
//     <div class="demo-container">
//       <h2>Enhanced Multi-Select Dropdown Demo</h2>
      
//       <div class="demo-section">
//         <h3>Basic Multi-Select</h3>
//         <app-multi-select-dropdown
//           [options]="basicOptions"
//           [placeholder]="'Select countries...'"
//           optionKey="id"
//           optionValue="name"
//           (optionChange)="onBasicSelectionChange($event)"
//           (dropdownStateChange)="onDropdownStateChange($event)"
//         ></app-multi-select-dropdown>
//         <div class="selection-display">
//           <strong>Selected:</strong> {{ basicSelected.length }} items
//         </div>
//       </div>

//       <div class="demo-section">
//         <h3>Customizable Multi-Select</h3>
//         <div class="controls">
//           <label>
//             <input type="checkbox" [(ngModel)]="isDisabled" />
//             Disable Dropdown
//           </label>
//           <label>
//             <input type="checkbox" [(ngModel)]="isSearchable" />
//             Enable Search
//           </label>
//           <label>
//             Max Display Items: 
//             <input type="number" [(ngModel)]="maxDisplayItems" min="1" max="10" />
//           </label>
//         </div>
        
//         <app-multi-select-dropdown
//           [options]="customOptions"
//           [placeholder]="'Select skills...'"
//           [disabled]="isDisabled"
//           [searchable]="isSearchable"
//           [maxDisplayItems]="maxDisplayItems"
//           optionKey="id"
//           optionValue="name"
//           (optionChange)="onCustomSelectionChange($event)"
//         ></app-multi-select-dropdown>
//         <div class="selection-display">
//           <strong>Selected:</strong> {{ customSelected.length }} items
//         </div>
//       </div>

//       <div class="demo-section">
//         <h3>Dynamic Options</h3>
//         <div class="controls">
//           <button (click)="addRandomOption()" [disabled]="isDisabled">Add Random Option</button>
//           <button (click)="clearAllOptions()" [disabled]="isDisabled">Clear All</button>
//           <button (click)="resetSelections()" [disabled]="isDisabled">Reset Selections</button>
//         </div>
        
//         <app-multi-select-dropdown
//           [options]="dynamicOptions"
//           [placeholder]="'Select items...'"
//           optionKey="id"
//           optionValue="name"
//           (optionChange)="onDynamicSelectionChange($event)"
//         ></app-multi-select-dropdown>
//         <div class="selection-display">
//           <strong>Selected:</strong> {{ dynamicSelected.length }} items
//           <br>
//           <strong>Total Options:</strong> {{ dynamicOptions.length }} items
//         </div>
//       </div>

//       <div class="demo-section">
//         <h3>Form Integration</h3>
//         <form [formGroup]="demoForm" (ngSubmit)="onSubmit()">
//           <app-multi-select-dropdown
//             [options]="formOptions"
//             [placeholder]="'Select categories...'"
//             optionKey="id"
//             optionValue="name"
//             formControlName="categories"
//             (optionChange)="onFormSelectionChange($event)"
//           ></app-multi-select-dropdown>
          
//           <button type="submit" [disabled]="!demoForm.valid">Submit Form</button>
//         </form>
        
//         <div class="selection-display">
//           <strong>Form Value:</strong> {{ demoForm.get('categories')?.value | json }}
//         </div>
//       </div>
//     </div>
//   `,
//   styles: [`
//     .demo-container {
//       max-width: 800px;
//       margin: 0 auto;
//       padding: 20px;
//       font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
//     }

//     .demo-section {
//       margin-bottom: 30px;
//       padding: 20px;
//       border: 1px solid #e9ecef;
//       border-radius: 8px;
//       background-color: #f8f9fa;
//     }

//     .demo-section h3 {
//       margin-top: 0;
//       color: #495057;
//       border-bottom: 2px solid #dee2e6;
//       padding-bottom: 10px;
//     }

//     .controls {
//       margin-bottom: 15px;
//       display: flex;
//       gap: 15px;
//       flex-wrap: wrap;
//       align-items: center;
//     }

//     .controls label {
//       display: flex;
//       align-items: center;
//       gap: 5px;
//       font-size: 14px;
//     }

//     .controls input[type="number"] {
//       width: 60px;
//       padding: 4px;
//       border: 1px solid #ced4da;
//       border-radius: 3px;
//     }

//     .controls button {
//       padding: 6px 12px;
//       background-color: #0d6efd;
//       color: white;
//       border: none;
//       border-radius: 4px;
//       cursor: pointer;
//       font-size: 12px;
//       transition: background-color 0.2s;
//     }

//     .controls button:hover:not(:disabled) {
//       background-color: #0b5ed7;
//     }

//     .controls button:disabled {
//       background-color: #6c757d;
//       cursor: not-allowed;
//     }

//     .selection-display {
//       margin-top: 10px;
//       padding: 10px;
//       background-color: white;
//       border: 1px solid #dee2e6;
//       border-radius: 4px;
//       font-size: 14px;
//       color: #495057;
//     }

//     form {
//       margin-top: 15px;
//     }

//     form button {
//       margin-top: 10px;
//       padding: 8px 16px;
//       background-color: #28a745;
//       color: white;
//       border: none;
//       border-radius: 4px;
//       cursor: pointer;
//       font-size: 14px;
//     }

//     form button:hover:not(:disabled) {
//       background-color: #218838;
//     }

//     form button:disabled {
//       background-color: #6c757d;
//       cursor: not-allowed;
//     }
//   `]
// })
// export class MultiSelectDemoComponent {
//   // Basic demo
//   basicOptions = [
//     { id: 1, name: 'United States' },
//     { id: 2, name: 'Canada' },
//     { id: 3, name: 'United Kingdom' },
//     { id: 4, name: 'Germany' },
//     { id: 5, name: 'France' },
//     { id: 6, name: 'Japan' },
//     { id: 7, name: 'Australia' },
//     { id: 8, name: 'Brazil' }
//   ];
//   basicSelected: any[] = [];

//   // Customizable demo
//   customOptions = [
//     { id: 1, name: 'JavaScript' },
//     { id: 2, name: 'TypeScript' },
//     { id: 3, name: 'Angular' },
//     { id: 4, name: 'React' },
//     { id: 5, name: 'Vue.js' },
//     { id: 6, name: 'Node.js' },
//     { id: 7, name: 'Python' },
//     { id: 8, name: 'Java' },
//     { id: 9, name: 'C#' },
//     { id: 10, name: 'PHP' }
//   ];
//   customSelected: any[] = [];
//   isDisabled = false;
//   isSearchable = true;
//   maxDisplayItems = 3;

//   // Dynamic demo
//   dynamicOptions = [
//     { id: 1, name: 'Item 1' },
//     { id: 2, name: 'Item 2' },
//     { id: 3, name: 'Item 3' }
//   ];
//   dynamicSelected: any[] = [];
//   private nextId = 4;

//   // Form demo
//   formOptions = [
//     { id: 1, name: 'Technology' },
//     { id: 2, name: 'Business' },
//     { id: 3, name: 'Health' },
//     { id: 4, name: 'Education' },
//     { id: 5, name: 'Entertainment' }
//   ];
//   demoForm: FormGroup;

//   constructor(private fb: FormBuilder) {
//     this.demoForm = this.fb.group({
//       categories: [[]]
//     });
//   }

//   onBasicSelectionChange(selected: any[]): void {
//     this.basicSelected = selected;
//     console.log('Basic selection changed:', selected);
//   }

//   onCustomSelectionChange(selected: any[]): void {
//     this.customSelected = selected;
//     console.log('Custom selection changed:', selected);
//   }

//   onDynamicSelectionChange(selected: any[]): void {
//     this.dynamicSelected = selected;
//     console.log('Dynamic selection changed:', selected);
//   }

//   onFormSelectionChange(selected: any[]): void {
//     console.log('Form selection changed:', selected);
//   }

//   onDropdownStateChange(isOpen: boolean): void {
//     console.log('Dropdown state changed:', isOpen ? 'opened' : 'closed');
//   }

//   addRandomOption(): void {
//     const randomNames = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'];
//     const randomName = randomNames[Math.floor(Math.random() * randomNames.length)];
//     const newOption = { id: this.nextId++, name: `${randomName} ${this.nextId - 1}` };
//     this.dynamicOptions = [...this.dynamicOptions, newOption];
//   }

//   clearAllOptions(): void {
//     this.dynamicOptions = [];
//     this.dynamicSelected = [];
//   }

//   resetSelections(): void {
//     this.dynamicSelected = [];
//   }

//   onSubmit(): void {
//     if (this.demoForm.valid) {
//       console.log('Form submitted:', this.demoForm.value);
//       alert('Form submitted! Check console for details.');
//     }
//   }
// } 