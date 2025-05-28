import { CommonModule } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ContainerService } from "../../../../services/container.service";
import { ImageViewerComponent } from "../../../../../../shared/components/image-viewer/image-viewer.component";

@Component({
  selector: "app-upload-image",
  standalone: true,
  imports: [CommonModule, NzIconModule, ImageViewerComponent],
  templateUrl: "./upload-image.component.html",
  styleUrl: "./upload-image.component.css",
})
export class UploadImageComponent implements OnInit {
  uploadedFiles: string[] = [];
  isExpanded = true;
  showForm: boolean = true;
  selectedFiles: File[] = [];
  imageOfDamageContainer: string | null = null;
  containerId: string = ""; // This should be passed from parent component
  @Input() containerData!: any;
  showViewer = false;

  constructor(private containerService: ContainerService) {}

  ngOnInit() {
    // Initialize component
  }

  onFileSelected(event: any) {
    const files = event.target.files;
    this.selectedFiles = Array.from(files);
    for (let i = 0; i < files.length; i++) {
      this.uploadedFiles.push(files[i].name);
    }
  }

  browseFiles() {
    document.getElementById("fileInput")?.click();
  }

  removeFile(index: number) {
    this.uploadedFiles.splice(index, 1);
    this.selectedFiles.splice(index, 1);
  }

  onUpload(): void {
    if (this.selectedFiles.length === 0) return;

    for (const file of this.selectedFiles) {
      const reader = new FileReader();
      reader.onload = () => {
        const base64 = reader.result as string;
        const base64String = (reader.result as string).split(",")[1];
        const body = {
          image: base64String, // key: 'image', value: base64 string
        };
        this.containerService
          .uploadImage(base64String, this.containerData.ID)
          .subscribe({
            next: (response: any) => {
              console.log("Response:", response);
            },
            error: (err: any) => {
              console.error("Upload error:", err);
            },
          });
      };
      reader.readAsDataURL(file);
    }
    this.selectedFiles = [];
  }

  getImageOfDamageContainer(): void {
    this.showViewer = true;
    this.containerService
      .getImageOfDamageContainer(this.containerData.ID)
      .subscribe(
        (response: any) => {
          //console.log('API Response:', response);

          const base64Data = response[0]?.BPhoto;

          if (base64Data && base64Data.length > 100) {
            this.imageOfDamageContainer =
              "data:image/jpeg;base64," + base64Data;
            //console.log('Image URL:', this.imageOfDamageContainer);
          } else {
            // console.warn('Invalid or empty base64 data');
            this.imageOfDamageContainer = null;
          }
        },
        (error) => {
          // console.error('Error fetching image:', error);/
        }
      );
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }
}
