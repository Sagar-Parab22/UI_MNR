import {
  Component,
  ElementRef,
  inject,
  OnInit,
  ViewChild,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { SparesService } from "../../../services/spares.service";
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { Operator, Site } from "./model";
import { LoggerService } from "../../../../../shared/service/logger.service";
import { error } from "@ant-design/icons-angular";

@Component({
  selector: "app-upload-stock",
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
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


  constructor(private fb: FormBuilder,private logger : LoggerService, private router : Router) {
    this.form = this.fb.group({
      site: ["", Validators.required],
      operator: ["", Validators.required],
      files: [null, Validators.required],
    });
  }

  ngOnInit() {
    this.getSiteList();
    this.getOperatorList();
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
      error : (error) =>{
        this.logger.error(error);
      }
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
    debugger;
    if (!this.form.valid || !this.fileUploaded) return;
    const formData = new FormData();
    formData.append("files", this.fileUploaded);
    formData.append("SiteID", this.form.get("site")?.value);
    formData.append("OperatorID", this.form.get("operator")?.value);

    this.SparesService.uploadStock(formData).subscribe({
      next: () => {
        alert("File uploaded successfully.");
        this.onReset();
      },
      error: (err) => {
        this.logger.error(err);
        alert("File upload failed. Please try again.");
      },
    });
  }

  back(): void {
    this.router.navigate(["/spares/mapping"]);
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
