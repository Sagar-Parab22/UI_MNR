import { CommonModule } from "@angular/common";
import { Component, ElementRef, Input, OnInit, ViewChild } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ContainerService } from "../../../../services/container.service";
import { ImageViewerComponent } from "../../../../../../shared/components/image-viewer/image-viewer.component";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-upload-image",
  standalone: true,
  imports: [CommonModule, NzIconModule, ImageViewerComponent, StatusMessageComponent],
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
  statusMessage: string | null = null;
  statusType: 'success' | 'error' = 'success';
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;



  constructor(private containerService: ContainerService) { }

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
        const fileName = file.name;
        // const base64 = reader.result as string;
        // const base64String = (reader.result as string).split(",")[1];
        // const body = {
        //   image: base64String, // key: 'image', value: base64 string
        // };
        this.containerService
          .uploadImage(fileName, this.containerData.ID)
          .subscribe({
            next: (response: any) => {
              //console.log("Response:", response);
              this.handleSuccess();
              this.clearFileInput();
            },
            error: (err: any) => {
              //console.error("Upload error:", err);
              this.handleError()
            },
          });
      };
      reader.readAsDataURL(file);
    }
    this.selectedFiles = [];
    this.uploadedFiles = [];
  }
  handleSuccess() {
    this.statusMessage = 'Upload successful';
    this.statusType = 'success';
  }
  handleError() {
    this.statusMessage = 'Something went wrong';
    this.statusType = 'error';
  }

  clearFileInput(): void {
    this.fileInput.nativeElement.value = '';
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
