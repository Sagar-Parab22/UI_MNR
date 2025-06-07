import { Component, Input, Output, EventEmitter, forwardRef, OnInit, OnChanges, SimpleChanges, ViewChild, ElementRef, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

@Component({
  selector: 'app-searchable-dropdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SearchableDropdownComponent),
      multi: true
    }
  ],
  host: {
    '[class.ng-invalid]': 'ngControl?.control?.invalid && ngControl?.control?.touched',
    '[class.ng-valid]': 'ngControl?.control?.valid && ngControl?.control?.touched',
    '[class.ng-touched]': 'ngControl?.control?.touched',
    '[class.ng-dirty]': 'ngControl?.control?.dirty'
  },
  templateUrl: './searchable-dropdown.component.html',
  styleUrls: ['./searchable-dropdown.component.css']
})
export class SearchableDropdownComponent implements ControlValueAccessor, OnInit, OnChanges {
  @ViewChild('searchInput') searchInput!: ElementRef;

  @Input() items: any[] = [];
  @Input() labelField: string = '';
  @Input() valueField: string = '';
  @Input() placeholder: string = 'Select an option';
  @Input() disabled: boolean = false;
  @Output() selectionChange = new EventEmitter<any>();
pendingValue: any = null;

  isOpen = false;
  searchText = '';
  selectedItem: any = null;
  filteredItems: any[] = [];
  focusedIndex = -1;
private selectedValue: any = null;

  private onChange: any = () => { };
  private onTouched: any = () => { };
constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    this.filteredItems = [...this.items];
  }
@HostListener('document:click', ['$event'])
onDocumentClick(event: MouseEvent): void {
  const clickedInside = this.elementRef.nativeElement.contains(event.target);
  if (!clickedInside) {
    this.isOpen = false;
  }
}
ngOnChanges(changes: SimpleChanges) {
  
  if (changes['items'] && this.items?.length > 0) {
    this.filteredItems = [...this.items];

    // Resolve selected item after items are set
    if (this.selectedValue != null) {
      this.selectedItem = this.items.find(
        item => item[this.valueField] === this.selectedValue
      );
    }
  }
}
writeValue(value: any): void {
  debugger;
  console.log('Items at writeValue:', this.items);
  this.selectedValue = value;

  if (this.items && this.items.length > 0) {
    this.selectedItem = this.items.find(
      item => item[this.valueField] === value
    );
  }
}

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggleDropdown() {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
      if (this.isOpen) {
        this.searchText = '';
        this.filteredItems = [...this.items];
        setTimeout(() => {
          this.searchInput?.nativeElement?.focus();
        }, 0);
      }
    }
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchText = input.value.toLowerCase();
    this.filteredItems = this.items.filter(item =>
      item[this.labelField].toLowerCase().includes(this.searchText)
    );
    this.focusedIndex = -1;
  }

 selectItem(item: any) {
  this.selectedItem = item;
  this.isOpen = false;
  this.searchText = '';
  this.onChange(item[this.valueField]); // <-- You must emit the value here
  this.selectionChange.emit(item); // Optional: emit the whole item
}

  clearSelection() {
    this.selectedItem = null;
    this.onChange(null);
    this.onTouched();
    this.selectionChange.emit(null);
  }

  onKeyDown(event: KeyboardEvent) {
    if (!this.isOpen) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        this.toggleDropdown();
      }
      return;
    }

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        this.focusedIndex = Math.min(this.focusedIndex + 1, this.filteredItems.length - 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        this.focusedIndex = Math.max(this.focusedIndex - 1, -1);
        break;
      case 'Enter':
        event.preventDefault();
        if (this.focusedIndex >= 0) {
          this.selectItem(this.filteredItems[this.focusedIndex]);
        }
        break;
      case 'Escape':
        event.preventDefault();
        this.isOpen = false;
        break;
    }
  }

  getDisplayValue(): string {
    return this.selectedItem ? this.selectedItem[this.labelField] : this.placeholder;
  }
} 