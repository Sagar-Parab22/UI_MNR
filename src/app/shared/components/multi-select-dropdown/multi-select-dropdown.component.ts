import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, Input, Output, ViewChild, forwardRef, OnInit, OnChanges, SimpleChanges } from '@angular/core';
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

export class MultiSelectDropdownComponent implements OnInit, OnChanges {
  @ViewChild('dropdownElement') dropdownElement!: ElementRef;

  @Input() options: any[] = [];
  @Output() optionChange = new EventEmitter<any[]>();
  @Input() placeholder: string = 'Select.....';
  @Input() optionKey: string = 'id';
  @Input() optionValue: string = 'value';
  @Input() maxDisplayItems: number = 3;
  @Input() searchable: boolean = true;
  @Input() disabled: boolean = false;

  @Output() labelRemoved = new EventEmitter<any[]>();
  @Output() dropdownStateChange = new EventEmitter<boolean>();

  selectedOption: any[] = [];
  isDropdownOpen: boolean = false;
  filteredOptions: any[] = [];
  noresultFound: boolean = false;
  searchMultiText: string = '';
  isListShow: boolean = false;
  allChecked: boolean = false;
  isFocused: boolean = false;
  isSearching: boolean = false;
  animationState: 'open' | 'closed' = 'closed';

  onChange: (value: any) => void = () => { };
  onTouched: () => void = () => { };

  ngOnInit(): void {
    this.filteredOptions = [...this.options || []];
    this.updateAllCheckedStatus();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['options'] && !changes['options'].firstChange) {
      this.filteredOptions = [...this.options || []];
      this.updateAllCheckedStatus();
      this.updateSelectedOptionsFromKeys();
    }
  }

  toggleDropdown(): void {
    if (this.disabled) return;
    
    this.isDropdownOpen = !this.isDropdownOpen;
    this.animationState = this.isDropdownOpen ? 'open' : 'closed';
    
    if (this.isDropdownOpen) {
      this.filteredOptions = [...this.options || []];
      this.isListShow = true;
      this.searchMultiText = '';
      this.isFocused = true;
    } else {
      this.isListShow = false;
      this.isFocused = false;
      this.searchMultiText = '';
    }
    
    this.updateAllCheckedStatus();
    this.dropdownStateChange.emit(this.isDropdownOpen);
  }

  toggleSelection(option: any): void {
    if (this.disabled) return;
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
    this.isSearching = this.searchMultiText.trim().length > 0;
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

  onSearchFocus(): void {
    this.isFocused = true;
    if (!this.isDropdownOpen) {
      this.toggleDropdown();
    }
  }

  onSearchBlur(): void {
    // Delay to allow for option clicks
    setTimeout(() => {
      this.isFocused = false;
    }, 200);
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
    if (this.disabled) return;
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
      this.closeDropdown();
    }
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.disabled) return;
    
    switch (event.key) {
      case 'Escape':
        this.closeDropdown();
        break;
      case 'Enter':
        if (this.isDropdownOpen) {
          event.preventDefault();
          // Select first filtered option if available
          if (this.filteredOptions.length > 0) {
            this.toggleSelection(this.filteredOptions[0]);
          }
        } else {
          this.toggleDropdown();
        }
        break;
    }
  }

  closeDropdown(): void {
    this.isDropdownOpen = false;
    this.isListShow = false;
    this.animationState = 'closed';
    this.isFocused = false;
    this.searchMultiText = '';
    this.dropdownStateChange.emit(false);
  }

  toggleAll(): void {
    if (this.disabled) return;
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

  updateSelectedOptionsFromKeys(): void {
    // Update selected options when options array changes
    if (this.selectedOption.length > 0) {
      const selectedKeys = this.selectedOption.map(opt => opt[this.optionKey]);
      this.selectedOption = this.options.filter(option => selectedKeys.includes(option[this.optionKey]));
    }
  }
  
  get displayedOptions(): any[] {
    return this.selectedOption.slice(0, this.maxDisplayItems);
  }

  get remainingOptionsCount(): number {
    return Math.max(0, this.selectedOption.length - this.maxDisplayItems);
  }

  get hasSelections(): boolean {
    return this.selectedOption.length > 0;
  }

  get containerClasses(): string {
    const classes = ['multiselect-dropdown-container'];
    if (this.disabled) classes.push('disabled');
    if (this.isFocused) classes.push('focused');
    if (this.hasSelections) classes.push('has-selections');
    if (this.isDropdownOpen) classes.push('dropdown-open');
    return classes.join(' ');
  }

  get selectedItemsClasses(): string {
    const classes = ['selected-items', 'form-control', 'text-400'];
    if (this.disabled) classes.push('disabled');
    if (this.isFocused) classes.push('focused');
    if (this.hasSelections) classes.push('has-selections');
    return classes.join(' ');
  }
}
