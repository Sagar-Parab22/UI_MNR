import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { EdiResponse } from '../../../models/edi/edi.interface';
import { MastersService } from '../../../services/masters.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-edit-edi',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule],
  templateUrl: './edit-edi.component.html',
  styleUrl: './edit-edi.component.css',
})
export class EditEdiComponent implements OnInit {
  form: FormGroup;
  operatorForm: FormGroup;
  emailRecipients: string[] = [];
  isEditing = false;
  communicationVisibility = {
    ftpPath: false,
    sftpKeyPath: false,
    sftpHost: false,
    toAddress: false
  };
  operatorOptions = [
    { Key: '1', value: 'ALL' },
    { Key: '2', value: 'FTP' },
    { Key: '3', value: 'EMAIL' },
    { Key: '4', value: 'SFTP' },
  ];
  frequencyCode = ['5 Minutes', '15 Minutes', 'One Hour', 'Four Hour', '24 Hours'];
  rows: EdiResponse[] = [];
  masterService = inject(MastersService);
  router = inject(Router);

  constructor(private fb: FormBuilder) {
    this.operatorForm = this.fb.group({
      operatorName: ['', Validators.required],
      operatorType: [''],
      emptyType: [''],
      ediType: [''],
      geoCode: [''],
      communicationType: [''],
      toAddress: ['', [Validators.email]],
      frequency: [''],
      status: [''],
    });
  }

  ngOnInit(): void {
    this.getEdi();
  }

  enableEdit() {
    this.isEditing = true;
  }

  onCommunicationTypeChange(event: Event): void {
    const selectedOption = (event.target as HTMLSelectElement).value;
    // Reset all
    this.communicationVisibility = {
      ftpPath: false,
      sftpKeyPath: false,
      sftpHost: false,
      toAddress: false
    };

    // Show/hide based on selection
    switch (selectedOption) {
      case '1': // ALL
        this.communicationVisibility = {
          ftpPath: true,
          sftpKeyPath: true,
          sftpHost: true,
          toAddress: true
        };
        break;
      case '2': // FTP
        this.communicationVisibility.ftpPath = true;
        break;
      case '3': // EMAIL
        this.communicationVisibility.toAddress = true;
        break;
      case '4': // SFTP
        this.communicationVisibility.ftpPath = true;
        this.communicationVisibility.sftpKeyPath = true;
        this.communicationVisibility.sftpHost = true;
        break;
    }
  }
  
  cancel() {
    this.router.navigate(['masters/edi-configuration']);
  }

  reset(): void {
    this.operatorForm.reset({
      operatorType: '',
      emptyType: '',
      ediType: '',
      geoCode: '',
      communicationType: '',
      toAddress: '',
      frequency: '',
      status: '',
    });
    this.emailRecipients = [];
  }

  onSubmit(): void {
    if (this.operatorForm.valid) {
      const data = {
        ...this.operatorForm.value,
        emailRecipients: this.emailRecipients,
      };
      console.log('Form Data:', data);
    }
  }

  getEdi(): void {
    this.masterService.getedi().subscribe((response: any) => {
      if (Array.isArray(response)) {
        this.rows = response;
      } else if (response) {
        this.rows = [response];
      } else {
        this.rows = [];
      }

      // Set operatorType and emptyPool if available
      const firstRow = this.rows[0];
      this.operatorForm.patchValue({
        operatorType: firstRow?.operatorType || '',
        emptyPool: firstRow?.emptyPool || '',
        operatorName: firstRow?.operatorName || '',
        emptyType: firstRow?.emptyType || '',
        ediType: firstRow?.ediType || '',
        geoCode: firstRow?.geoCode || '',
        communicationType: firstRow?.communicationType || '',
        toAddress: firstRow?.toAddress || '',
        frequency: firstRow?.frequency || '',
        status: firstRow?.status || '',
      });
    });
  }

  addEmail(): void {
    const emailControl = this.operatorForm.get('toAddress');
    const email = emailControl?.value?.trim();

    if (email && emailControl?.valid && !this.emailRecipients.includes(email)) {
      this.emailRecipients.push(email);
      emailControl?.reset();
    }
  }

  removeEmail(email: string): void {
    this.emailRecipients = this.emailRecipients.filter((e) => e !== email);
  }

  onEmailKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addEmail();
    }
  }
}
