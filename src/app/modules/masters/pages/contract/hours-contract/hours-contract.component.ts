import { Location } from '@angular/common';
import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-hours-contract',
  standalone: true,
  imports: [],
  templateUrl: './hours-contract.component.html',
  styleUrl: './hours-contract.component.css',
})
export class HoursContractComponent {
  constructor(private location: Location) { }

  goBack(event: Event) {
    event.preventDefault(); // ⛔ Prevents default anchor navigation
    this.location.back();
  }
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  selectedFileName: string = '';

  triggerFileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
    }
  }
}
