import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-view-location',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, NzIconModule],
  templateUrl: './view-location.component.html',
  styleUrl: './view-location.component.css',
})
export class ViewLocationComponent {
  selectedOption = '';
  availableOptions = [
    {
      code: '03 - 0832/40',
      description:
        'Removal of garment rack, including longitudinal rails, transverse beams, strings or straps/X',
    },
    {
      code: '03 - 2651/40',
      description: 'FRONT CORNER POST – SECTION 140/X',
    },
    {
      code: '04 - 1234/40',
      description: 'Additional repair item example',
    },
  ];

  selectedItems: any = [];

  constructor() {}

  ngOnInit(): void {}

  onOptionSelected(): void {
    if (!this.selectedOption) return;

    const selectedItem = this.availableOptions.find(
      (option) => option.code === this.selectedOption
    );
    if (
      selectedItem &&
      !this.selectedItems.some(
        (item: { code: string }) => item.code === selectedItem.code
      )
    ) {
      this.selectedItems.push(selectedItem);
    }

    // Reset dropdown
    this.selectedOption = '';
  }

  removeItem(index: number): void {
    this.selectedItems.splice(index, 1);
  }
}
