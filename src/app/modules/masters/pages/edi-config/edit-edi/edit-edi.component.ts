import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-edit-edi',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, NzIconModule],
  templateUrl: './edit-edi.component.html',
  styleUrl: './edit-edi.component.css',
})
export class EditEdiComponent {
  form: FormGroup;
  emailRecipients: string[] = [];
  isEditing = false;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      operatorType: ['Liner'],
      emptyType: ['MSK'],
      ediType: ['MAERSK EDI'],
      geoCode: ['6BD'],
      communicationType: ['Email'],
      toAddress: ['', [Validators.email]],
      frequency: ['5 Minutes'],
      status: ['Active'],
    });
  }

  enableEdit() {
    this.isEditing = true;
  }

  cancel() {
    this.isEditing = false;
  }

  reset(): void {
    this.form.reset({
      operatorType: 'Liner',
      emptyType: 'MSK',
      ediType: 'MAERSK EDI',
      geoCode: '',
      communicationType: '',
      toAddress: '',
      frequency: '',
      status: '',
    });
    this.emailRecipients = [];
  }

  onSubmit(): void {
    if (this.form.valid) {
      const data = {
        ...this.form.value,
        emailRecipients: this.emailRecipients,
      };
      console.log('Form Data:', data);
    }
  }

  addEmail(): void {
    const emailControl = this.form.get('toAddress');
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
