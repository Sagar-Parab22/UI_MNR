import { CommonModule } from "@angular/common";
import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { LoaderComponent } from "../../../../../shared/components/loader/loader.component";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { LoggerService } from "../../../../../shared/service/logger.service";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { SparesService } from "../../../services/spares.service";
import { Operator, Site } from "./model";
import { downloadFileFromAssets } from "../../../../../shared/utils/file-download.util";

@Component({
  selector: "app-upload-stock",
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    StatusMessageComponent,
    LoaderComponent,
  ],
  templateUrl: "./upload-stock.component.html",
  styleUrl: "./upload-stock.component.css",
})
export class UploadStockComponent implements OnInit {
  form: FormGroup;
  selectedFileName: string = "";
  siteList: Site[] = [];
  operatorList: Operator[] = [];
  @ViewChild("fileInput") fileInput!: ElementRef<HTMLInputElement>;
  isFileSelected: boolean = false;
  fileUploaded: File | null = null;
  SparesService = inject(SparesService);
  sharedService2 = inject(SharedDataService2);
  loading = false;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

  constructor(
    private fb: FormBuilder,
    private logger: LoggerService,
    private router: Router
  ) {
    this.form = this.fb.group({
      site: ["", Validators.required],
      operator: ["", Validators.required],
      files: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.getSiteList();
    this.getOperatorList();

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null); // Clear it from service too
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });
  }

  FileInput(): void {
    this.fileInput.nativeElement.click();
  }

  getSiteList(): void {
    this.SparesService.getSiteList().subscribe({
      next: (data: Site[]) => {
        this.siteList = data;
      },
      error: (error) => {
        this.logger.error(error);
      },
    });
  }

  getOperatorList(): void {
    this.SparesService.getOperatorList().subscribe({
      next: (data: Operator[]) => {
        this.operatorList = data;
      },
      error: (error) => {
        this.logger.error(error);
      },
    });
  }

  handleFileInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFileName = input.files[0].name;
      this.fileUploaded = input.files[0];
      this.isFileSelected = true;
      this.form.get("files")?.setValue(input.files[0]);
    } else {
      this.selectedFileName = "";
      this.isFileSelected = false;
      this.fileUploaded = null;
      this.form.get("files")?.setValue(null);
    }
  }

  onSubmit(): void {
    this.loading = true;
    if (!this.form.valid || !this.fileUploaded) return;
    const formData = new FormData();
    formData.append("files", this.fileUploaded);
    formData.append("SiteID", this.form.get("site")?.value);
    formData.append("OperatorID", this.form.get("operator")?.value);
    this.loading = false;
    this.SparesService.uploadStock(formData).subscribe({
      next: (response: any) => {
        if (response.messages[0].type === "SUCCESS") {
          const message =
            response.messages[0].description || "Update completed.";
          this.sharedService2.setStatusMessage(message, "success");
          this.router.navigate(["/spares/mapping"]);
        } else {
          const message =
            response.messages[0].description || "Something went wrong.";
          this.sharedService2.setStatusMessage(message, "error");
        }
      },
      error: (error) => {
        this.sharedService2.setStatusMessage(
          "A critical server error occurred.",
          "error"
        );
      },
    });
  }

  back(): void {
    this.router.navigate(["/spares/mapping"]);
  }

  downloadTemplate(): void {
    downloadFileFromAssets(
      "files/Upload Stock Template.xlsx",
      "UploadStockTemplate.xlsx"
    );
  }

  onReset(): void {
    this.form.reset({
      site: "",
      operator: "",
      file: null,
    });
    this.selectedFileName = "";
  }
}
