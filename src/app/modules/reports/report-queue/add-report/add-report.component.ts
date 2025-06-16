import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-report',
  standalone: true,
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './add-report.component.html',
  styleUrl: './add-report.component.css'
})
export class AddReportComponent {
  isSubmitting: boolean = false;
  reportForm!: FormGroup;
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  reportTypes: string[] = ['Sales', 'Inventory', 'Finance'];
fileTypes: string[] = ['PDF', 'XLSX', 'DOCX'];

ngOnInit(): void {
    this.reportForm = this.fb.group({
      reportName: ['', Validators.required],
      reportType: ['', Validators.required],
      fileType: ['', Validators.required],
      
    });
  }
  onCancel(){
    this.router.navigate(['/reports']);
  }

  onSubmit(){

  }

}
