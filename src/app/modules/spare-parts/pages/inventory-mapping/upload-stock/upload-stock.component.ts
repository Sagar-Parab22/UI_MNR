import { Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-upload-stock',
  standalone: true,
  imports: [],
  templateUrl: './upload-stock.component.html',
  styleUrl: './upload-stock.component.css',
})
export class UploadStockComponent {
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
