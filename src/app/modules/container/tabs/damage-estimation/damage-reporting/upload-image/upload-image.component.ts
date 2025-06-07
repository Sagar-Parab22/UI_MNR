import { CommonModule } from "@angular/common";
import { Component, ElementRef, inject, Input, OnInit, ViewChild } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { ContainerService } from "../../../../services/container.service";
import { ImageViewerComponent } from "../../../../../../shared/components/image-viewer/image-viewer.component";
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";
//import { BlobStorageService } from "../../../../../../shared/service/blob.service";
import { AzureStorageService } from "../../../../../../shared/service/azure-storage.service";
import { getFileNameFromBlobUrl } from "../../../../../../shared/utils/filenameFromUrl";
import { environment } from "../../../../../../../environment/environment";
import { generateBlobImageUrls } from "../../../../../../shared/utils/blobImageUrls";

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
  imageOfDamageContainer: string[] = [];
  containerId: string = ""; // This should be passed from parent component
  @Input() containerData!: any;
  showViewer = false;
  statusMessage: string | null = null;
  statusType: 'success' | 'error' = 'success';
  uploadedImageUrl: string[] = [];
  retrieveImageFileName: string[] = [];
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
  baseBlobUrl = environment.azureStorageBaseUrl;
  containerName = environment.azureStorageContainerName;
  sasToken = environment.sasToken;

  private blobService = inject(AzureStorageService)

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

  async onUpload() {

    //if (this.selectedFiles.length === 0) return;
    // const file = event.target.files[0];
    // if (!file) return;

    console.log('Selected Files:', this.selectedFiles);


    for (const file of this.selectedFiles) {
      // const fileName = file.name;
      const url = await this.blobService.uploadFile(file)
      this.uploadedImageUrl.push(url); // Add the URL to the array
      const fileName = getFileNameFromBlobUrl(url)
      console.log('Uploaded File URL:', url);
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
          debugger
          if( response.length === 0) {
            this.statusMessage= 'No image found for this container';
            this.statusType = 'error';
            return
          }
          //console.log('API Response:', response);
          if (this.uploadedImageUrl.length !== 0) {
            this.imageOfDamageContainer = this.uploadedImageUrl
          }
          else{
            const imageUrls = generateBlobImageUrls(response[0].BPhoto, this.baseBlobUrl, this.containerName, this.sasToken);
            this.imageOfDamageContainer = imageUrls;
          }


          // const base64Data ='https://mnrblbstg01.blob.core.windows.net/images-1/1749115174081-email_html.png?sp=racwdli&st=2025-06-05T05:48:43Z&se=2025-06-11T13:48:43Z&skoid=94ae65c6-fe29-4fb2-8641-0c12af2f346d&sktid=3ed9ad82-5a8b-43cf-9b4a-d0dc6b3d34ae&skt=2025-06-05T05:48:43Z&ske=2025-06-11T13:48:43Z&sks=b&skv=2024-11-04&sip=203.192.238.228&sv=2024-11-04&sr=c&sig=ZxPU6rQBWwj7J4We0R9grxpC%2BA6EXYyWk8p1YO%2FtBH4%3D' //response[0]?.BPhoto;

          // if (base64Data && base64Data.length > 100) {
          //   this.imageOfDamageContainer =base64Data;
          //     //"data:image/jpeg;base64," + base64Data;
          //   //console.log('Image URL:', this.imageOfDamageContainer);
          // } else {
          //   // console.warn('Invalid or empty base64 data');
          //   this.imageOfDamageContainer = null;
          // }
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
