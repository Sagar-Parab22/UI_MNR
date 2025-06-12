import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ClosureComponent } from "./closure/closure.component";
import { ApproveEstimationComponent } from "./approve-estimation/approve-estimation.component";
import { WojoOrdersComponent } from "./wojo-orders/wojo-orders.component";
import { DamageEstimationComponent } from "./damage-estimation/damage-estimation.component";
import { Router } from '@angular/router';
import { DamageReportingComponent } from './damage-estimation/damage-reporting/damage-reporting.component';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule, ClosureComponent, ApproveEstimationComponent, WojoOrdersComponent, DamageReportingComponent],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.css'
})
export class TabsComponent {
  steps = [
    { label: 'Damage Reporting & Create Estimation', status: 'active' },
    { label: 'Approve Estimation', status: 'active' },
    { label: 'Work / Job Orders', status: 'active' },
    { label: 'Closure', status: 'active' },//disabled
  ];

  currentStep = 0;

  constructor(private router: Router) {}

  goToStep(index: number) {
    if (this.steps[index].status !== 'disabled') {
      this.currentStep = index;
    }
  }

  completeStep() {
    //debugger
    if (this.currentStep < this.steps.length - 1) {
      this.steps[this.currentStep].status = 'completed';
      this.steps[this.currentStep + 1].status = 'active';
      this.steps[this.currentStep].status = 'disabled';
      this.currentStep += 1;
    } else {
      this.steps[this.currentStep].status = 'completed';
    }
  }

  // prevStep() {
  //   if (this.currentStep > 0) {
  //     this.currentStep -= 1;
  //   }
  //   this.router.navigate(['/container']);
  // }

  prevStep() {
    if (this.currentStep > 0) {
      // Enable previous step
      this.steps[this.currentStep - 1].status = 'active';
      // Revert current step status
      this.steps[this.currentStep].status = 'active';
      this.currentStep -= 1;
    } else {
      // If already on first step, go back to container view
      this.router.navigate(['/container']);
    }
  }
}
