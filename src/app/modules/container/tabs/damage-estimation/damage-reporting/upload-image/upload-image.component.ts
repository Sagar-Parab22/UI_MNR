import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-upload-image',
  standalone: true,
  imports: [CommonModule, NzIconModule],
  templateUrl: './upload-image.component.html',
  styleUrl: './upload-image.component.css',
})
export class UploadImageComponent {
  uploadedFiles: string[] = [];
  isExpanded = true;
  showForm: boolean = true;

  onFileSelected(event: any) {
    const files = event.target.files;
    for (let i = 0; i < files.length; i++) {
      this.uploadedFiles.push(files[i].name);
    }
  }

  browseFiles() {
    // Implement file selection logic here
    document.getElementById('fileInput')?.click();
  }

  removeFile(index: number) {
    this.uploadedFiles.splice(index, 1);
  }

  uploadFiles() {
    // Implement actual upload logic here
    console.log('Files uploaded:', this.uploadedFiles);
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
