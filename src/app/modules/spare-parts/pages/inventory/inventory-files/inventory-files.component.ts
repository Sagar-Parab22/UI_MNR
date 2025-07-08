import { CommonModule } from "@angular/common";
import { Component, ElementRef, inject, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SparesService } from "../../../services/spares.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";

@Component({
  selector: "app-inventory-files",
  standalone: true,
  imports: [CommonModule, NzIconModule, ReactiveFormsModule],
  templateUrl: "./inventory-files.component.html",
  styleUrl: "./inventory-files.component.css",
})
export class InventoryFilesComponent {
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;
  inventoryForm: FormGroup;
  selectedFileName: string = "";
  showForm: boolean = true;
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  sparesService = inject(SparesService);
  sharedService2 = inject(SharedDataService2);
  sharedService = inject(SharedDataService);
  invalidFileType: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.createForm();
  }
  createForm(): void {
    this.inventoryForm = this.fb.group({
      files: ["", Validators.required],
      remark: ["", Validators.required],
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  FileInput(): void {
    this.fileInput.nativeElement.click();
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const fileName = file.name.toLowerCase();
      const validExtension = fileName.endsWith(".xlsx");
      const validMimeType =
        file.type ===
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

      if (validExtension && validMimeType) {
        this.selectedFileName = file.name;
        this.fileUploaded = file;
        this.isFileSelected = true;
        this.invalidFileType = false;
        this.inventoryForm.get("files")?.setValue(file);
      } else {
        this.invalidFileType = true;
        input.value = ""; // Clear the input
        this.selectedFileName = "";
        this.fileUploaded = null;
        this.isFileSelected = false;
        this.inventoryForm.get("files")?.setValue(null);
      }
    } else {
      this.invalidFileType = false;
      this.selectedFileName = "";
      this.fileUploaded = null;
      this.isFileSelected = false;
      this.inventoryForm.get("files")?.setValue(null);
    }
  }

  onReset(): void {
    this.inventoryForm.reset();
    this.selectedFileName = "";
    this.isFileSelected = false;
    this.fileUploaded = null;
  }

  onSubmit(): void {
    if (!this.inventoryForm.valid || !this.fileUploaded) return;

    const formData = new FormData();
    formData.append("files", this.fileUploaded);
    formData.append("Remark", this.inventoryForm.get("remark")?.value);

    this.sparesService.uploadInventory(formData).subscribe({
      next: (response: any) => {
        const messageObj = response?.messages?.[0];
        const isSuccess = messageObj?.type === "SUCCESS";
        let finalMessage = "";

        if (messageObj?.description) {
          try {
            const parsed = JSON.parse(messageObj.description);
            finalMessage = parsed.map((item: any) => item.Message).join("\n");
          } catch {
            finalMessage = messageObj.description;
          }
        }

        this.sharedService2.setStatusMessage(
          finalMessage,
          isSuccess ? "success" : "error"
        );

        if (isSuccess) {
          this.onReset();
          this.sharedService2.triggerRefresh();
          this.sparesService.getInventoryList();
        }
      },
      error: (error) => {
        const messageObj = error?.error?.messages?.[0];
        let errorMessage = "";

        if (messageObj?.description) {
          try {
            const parsed = JSON.parse(messageObj.description);
            errorMessage = parsed.map((item: any) => item.Message).join("\n");
          } catch {
            errorMessage = messageObj.description;
          }
        }

        this.sharedService2.setStatusMessage(errorMessage, "error");
        this.onReset();
      },
    });
  }

  downloadTemplate(): void {
    this.sparesService.downloadTemplate().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "SparePartStockMapping.xlsx";
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        const message = err?.error?.description || "Unable to download file.";
        this.sharedService2.setStatusMessage(message, "error");
      },
    });
  }
}
