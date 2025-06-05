import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-image-viewer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-viewer.component.html',
  styleUrl: './image-viewer.component.css'
})
export class ImageViewerComponent {
  //@Input() images: string[] = [];
  @Input() images: string[] = [];           // ✅ now directly typed as array
  @Input() show: boolean = false;
  @Output() closeViewer = new EventEmitter<void>();

  imageList: string[] = [];
  currentIndex = 0;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['images'] && this.images) {
      this.imageList = this.images;
      this.currentIndex = 0;
    }
  }

  close() {
    this.closeViewer.emit();
    this.show = false;
  }

  prev() {
    if (this.imageList.length > 0) {
      this.currentIndex = (this.currentIndex - 1 + this.imageList.length) % this.imageList.length;
    }
  }

  next() {
    if (this.imageList.length > 0) {
      this.currentIndex = (this.currentIndex + 1) % this.imageList.length;
    }
  }
}
