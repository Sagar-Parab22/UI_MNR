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

  showFileError(): boolean {
    const filesControl = this.inventoryForm.get("files");
    return (
      (filesControl?.invalid && filesControl?.touched) || this.invalidFileType
    );
  }

  getFileErrorMessage(): string {
    if (this.invalidFileType) {
      return "Please upload only .xlsx files";
    }
    if (this.inventoryForm.get("files")?.errors?.["required"]) {
      return "File is required";
    }
    return "";
  }

  handleFileInput(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validExtensions = [".xlsx"];
      const fileExtension = file.name
        .substring(file.name.lastIndexOf("."))
        .toLowerCase();

      if (validExtensions.includes(fileExtension)) {
        this.selectedFileName = file.name;
        this.inventoryForm.patchValue({ files: file.name });
        this.invalidFileType = false;
      } else {
        this.invalidFileType = true;
        this.selectedFileName = "";
        this.inventoryForm.patchValue({ files: "" });
        this.fileInput.nativeElement.value = "";
      }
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
        const message = response.description || "File Uploaded Successfully.";
        const type = response.type === "ERROR" ? "error" : "success";
        this.sharedService2.setStatusMessage(message, type);
        this.onReset();
      },
      error: (error) => {
        const message = error?.error?.description || "Something went wrong.";
        this.sharedService2.setStatusMessage(message, "error");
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
