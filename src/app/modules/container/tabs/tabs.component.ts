import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { ClosureComponent } from "./closure/closure.component";
import { ApproveEstimationComponent } from "./approve-estimation/approve-estimation.component";
import { WojoOrdersComponent } from "./wojo-orders/wojo-orders.component";
import { DamageEstimationComponent } from "./damage-estimation/damage-estimation.component";
import { ActivatedRoute, Router } from "@angular/router";
import { DamageReportingComponent } from "./damage-estimation/damage-reporting/damage-reporting.component";
import { ContainerService } from "../services/container.service";

@Component({
  selector: "app-tabs",
  standalone: true,
  imports: [
    CommonModule,
    ClosureComponent,
    ApproveEstimationComponent,
    WojoOrdersComponent,
    DamageReportingComponent,
  ],
  templateUrl: "./tabs.component.html",
  styleUrl: "./tabs.component.css",
})
export class TabsComponent implements OnInit {
  steps = [
    {
      label: "Damage Reporting & Create Estimation",
      status: "active",
      screenName: "DamageReporting",
      code: "D",
    },
    {
      label: "Approve Estimation",
      status: "disabled",
      screenName: "ApproveEstimation",
      code: "A",
    },
    {
      label: "Work / Job Orders",
      status: "disabled",
      screenName: "WorkJobOrder",
      code: "W",
    },
    { label: "Closure", status: "disabled", screenName: "Closure", code: "C" }, //disabled
  ];

  currentStep = 0;
  EstimationID: any;

  constructor(
    private router: Router,
    private containerService: ContainerService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      this.EstimationID = params["id"];
      this.getScreenEstimateStatus();
    });

    console.log("EstimationID", this.EstimationID);
  }

  goToStep(index: number) {
    if (this.steps[index].status !== "disabled") {
      this.currentStep = index;
    }
  }

  completeStep() {
    if (this.currentStep < this.steps.length - 1) {
      this.steps[this.currentStep].status = "completed";
      this.steps[this.currentStep + 1].status = "active";
      this.steps[this.currentStep].status = "disabled";
      this.currentStep += 1;
    } else {
      this.steps[this.currentStep].status = "completed";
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
      this.steps[this.currentStep - 1].status = "active";
      // Revert current step status
      this.steps[this.currentStep].status = "active";
      this.currentStep -= 1;
    } else {
      // If already on first step, go back to container view
      this.router.navigate(["/container"]);
    }
  }

  getScreenEstimateStatus() {
    debugger;
    this.containerService
      .getScreenEstimateStatus(this.EstimationID)
      .subscribe((data) => {
        console.log("data", data);

        const codeFromBackend = data?.DashboardStatus; // e.g., 'W'
        const stepIndex = this.steps.findIndex(
          (step) => step.code === codeFromBackend
        );

        if (stepIndex !== -1) {
          this.currentStep = stepIndex;

          // Mark previous steps as completed or active
          for (let i = 0; i < this.steps.length; i++) {
            if (i < stepIndex) {
              this.steps[i].status = "completed";
            } else if (i === stepIndex) {
              this.steps[i].status = "active";
            } else {
              this.steps[i].status = "disabled";
            }
          }
        }
      });
  }
}
