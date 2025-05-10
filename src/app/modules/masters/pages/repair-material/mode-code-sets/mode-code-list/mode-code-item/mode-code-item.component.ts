import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-mode-code-item',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './mode-code-item.component.html',
  styleUrl: './mode-code-item.component.css'
})
export class ModeCodeItemComponent implements OnInit {
  modeCodeForm!: FormGroup;
  @Input() parentId!: string | number;


  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.modeCodeForm = this.fb.group({
      RepairDescrption: ['', Validators.required],
      IsActive: true,
      Amount: this.fb.group({
        trial: [100.0],
        iron: [20.0],
        grossProfit: [1.0],
        doorHandle: [500.0],
        maersk: [25.0]
      })
    });
  }

  onSubmit(): void {
    if (this.modeCodeForm.valid) {
      console.log('Form submitted', this.modeCodeForm.value);
    }
  }

  onCancel(): void {
    this.modeCodeForm.reset();
  }
}
