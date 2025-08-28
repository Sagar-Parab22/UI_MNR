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
  isSubmitting = false;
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
    if (!this.inventoryForm.valid || !this.fileUploaded) {
      this.sharedService2.setStatusMessage(
        !this.fileUploaded
          ? "Please select a file to upload."
          : "Please fill required fields.",
        "error"
      );
      return;
    }

    this.isSubmitting = true;

    // derive these the same way you do elsewhere
    const siteId = 4; // or from state
    const user = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    const createdBy = Number(user?.ID) || 0;

    const remark = this.inventoryForm.get("remark")?.value ?? "";

    const fd = new FormData();
    // MUST be 'files' to bind to IFormFile files
    fd.append("files", this.fileUploaded);

    // All non-files must be strings
    fd.append("IsMasterUpload", String(false)); // or true if this is a master upload
    fd.append("SiteID", String(siteId));
    fd.append("CreatedBy", String(createdBy));
    fd.append("Remark", String(remark));

    this.sparesService.uploadInventory(fd).subscribe({
      next: (response: any) => {
        const msg = response?.messages?.[0];
        const isSuccess = msg?.type?.toUpperCase?.() === "SUCCESS";

        let finalMessage = "";
        if (msg?.description) {
          try {
            const parsed = JSON.parse(msg.description);
            finalMessage = Array.isArray(parsed)
              ? parsed
                  .map(
                    (x: any) => x?.Message ?? x?.message ?? JSON.stringify(x)
                  )
                  .join("\n")
              : parsed?.Message ?? parsed?.message ?? msg.description;
          } catch {
            finalMessage = msg.description;
          }
        } else {
          finalMessage = isSuccess
            ? "Inventory uploaded successfully."
            : response?.description ?? "Upload completed with warnings.";
        }

        this.sharedService2.setStatusMessage(
          finalMessage,
          isSuccess ? "success" : "error"
        );

        if (isSuccess) {
          this.onReset?.(); // if you have a reset method
          this.inventoryForm.reset();
          this.fileUploaded = null as any;
          this.sharedService2.triggerRefresh?.();
          this.sparesService.getInventoryList?.();
        }
      },
      error: (error) => {
        const msg = error?.error?.messages?.[0];
        let errText = "";
        if (msg?.description) {
          try {
            const parsed = JSON.parse(msg.description);
            errText = Array.isArray(parsed)
              ? parsed
                  .map(
                    (x: any) => x?.Message ?? x?.message ?? JSON.stringify(x)
                  )
                  .join("\n")
              : parsed?.Message ?? parsed?.message ?? msg.description;
          } catch {
            errText = msg.description;
          }
        } else {
          errText = error?.error?.description ?? "Upload failed.";
        }
        this.sharedService2.setStatusMessage(errText, "error");
      },
      complete: () => {
        this.isSubmitting = false;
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
