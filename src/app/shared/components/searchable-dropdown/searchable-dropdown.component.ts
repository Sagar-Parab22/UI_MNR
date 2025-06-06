import { Component, Input, Output, EventEmitter, forwardRef, OnInit, OnChanges, SimpleChanges, ViewChild, ElementRef } from '@angular/core';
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

  isOpen = false;
  searchText = '';
  selectedItem: any = null;
  filteredItems: any[] = [];
  focusedIndex = -1;

  private onChange: any = () => { };
  private onTouched: any = () => { };

  ngOnInit() {
    this.filteredItems = [...this.items];
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['items']) {
      this.filteredItems = [...this.items];
    }
  }

  writeValue(value: any): void {
    if (value) {
      this.selectedItem = this.items.find(item => item[this.valueField] === value);
    } else {
      this.selectedItem = null;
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
    this.onChange(item[this.valueField]);
    this.onTouched();
    this.selectionChange.emit(item);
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