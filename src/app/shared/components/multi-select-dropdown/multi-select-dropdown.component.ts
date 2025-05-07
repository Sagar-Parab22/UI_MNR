import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';



@Component({
  selector: 'app-multi-select-dropdown',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './multi-select-dropdown.component.html',
  styleUrl: './multi-select-dropdown.component.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MultiSelectDropdownComponent),
      multi: true
    }
  ]
})


export class MultiSelectDropdownComponent {
  @ViewChild('dropdownElement') dropdownElement!: ElementRef;

  @Input() options: any[] = [];
  @Output() optionChange = new EventEmitter<any[]>();
  @Input() placeholder: string = 'Select.....';
  @Input() optionKey: string = 'id';
  @Input() optionValue: string = 'value';

  @Output() labelRemoved = new EventEmitter<any[]>();

  selectedOption: any[] = [];
  isDropdownOpen: boolean = false;
  filteredOptions: any[] = [];
  noresultFound: boolean = false;
  searchMultiText: string = '';
  isListShow: boolean = false;
  allChecked: boolean = false;

  onChange: (value: any) => void = () => { };
  onTouched: () => void = () => { };

  ngOnInit(): void {
    this.filteredOptions = [...this.options || []];
  }

  toggleDropdown(): void {
    this.filteredOptions = [...this.options || []];
    this.isDropdownOpen = !this.isDropdownOpen;
    this.isListShow = !this.isListShow;
    this.searchMultiText = '';
    this.updateAllCheckedStatus();
  }

  toggleSelection(option: any): void {
    const selectedIndex = this.selectedOption.findIndex(opt => opt[this.optionKey] === option[this.optionKey]);
    if (selectedIndex > -1) {
      this.selectedOption.splice(selectedIndex, 1);
    } else {
      this.selectedOption.push(option);
    }
    // Send only the keys to the form control
    this.onChange(this.selectedOption.map(opt => opt[this.optionKey]));
    // Send the full selected option to the parent component
    this.optionChange.emit(this.selectedOption);
    this.updateAllCheckedStatus();
  }

  isSelected(item: any): boolean {
    return this.selectedOption.some(opt => opt[this.optionKey] === item[this.optionKey]);
  }

  searchDropdown(): void {
    if (this.searchMultiText.trim().length === 0) {
      this.filteredOptions = [...this.options || []];
      this.noresultFound = false;
      this.updateAllCheckedStatus();
      return;
    }
    
    this.filteredOptions = this.options.filter(option => {
      const optionValue = option[this.optionValue];
      return optionValue !== null && optionValue !== undefined && 
             optionValue.toString().toLowerCase().includes(this.searchMultiText.toLowerCase());
    });

    if (this.filteredOptions.length === 0) {
      this.noresultFound = true;
    } else {
      this.isDropdownOpen = true;
      this.isListShow = true;
      this.noresultFound = false;
    }
    this.updateAllCheckedStatus();
  }

  writeValue(value: any): void {
    if (value && Array.isArray(value)) {
      this.selectedOption = this.options.filter(option => value.includes(option[this.optionKey]));
    } else {
      this.selectedOption = [];
    }
    this.updateAllCheckedStatus();
  }

  deselect(itemKey: string): void {
    if (itemKey) {
      const optionSelection = this.selectedOption.filter(option => option[this.optionKey] === itemKey);
      this.labelRemoved.emit(optionSelection);
    }
    this.selectedOption = this.selectedOption.filter((e) => e[this.optionKey] !== itemKey);
    this.onChange(this.selectedOption.map(opt => opt[this.optionKey]));
    this.updateAllCheckedStatus();
  }

  registerOnChange(fn: (value: any) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  @HostListener('document:click', ['$event.target'])
  onClickOutside(targetElement: HTMLElement): void {
    if (this.dropdownElement && !this.dropdownElement.nativeElement.contains(targetElement)) {
      this.isDropdownOpen = false;
      this.isListShow = false;
    }
  }

  toggleAll(): void {
    this.allChecked = !this.allChecked;
    if (this.allChecked) {
      this.selectedOption = [...this.filteredOptions];
    } else {
      this.selectedOption = [];
    }
    this.onChange(this.selectedOption.map(opt => opt[this.optionKey]));
    this.optionChange.emit(this.selectedOption);
  }

  updateAllCheckedStatus(): void {
    this.allChecked = this.filteredOptions.length > 0 && 
                     this.filteredOptions.every(option => 
                       this.selectedOption.some(selected => selected[this.optionKey] === option[this.optionKey])
                     );
  }
  
  get displayedOptions(): any[] {
    return this.selectedOption.slice(0, 3);
  }

  get remainingOptionsCount(): number {
    return Math.max(0, this.selectedOption.length - 3);
  }
}
