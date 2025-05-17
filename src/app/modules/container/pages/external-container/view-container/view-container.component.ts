import { CommonModule } from "@angular/common";
import { Component, inject, OnDestroy, OnInit } from "@angular/core";
import { TabsComponent } from "../../../tabs/tabs.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { FormBuilder, ReactiveFormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { ContainerService } from "../../../services/container.service";
import { LoggerService } from "../../../../../shared/service/logger.service";
import { Subject, takeUntil } from "rxjs";

@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [CommonModule, TabsComponent, NzIconModule, ReactiveFormsModule],
  templateUrl: "./view-container.component.html",
  styleUrl: "./view-container.component.css",
})
export class ViewContainerComponent implements OnInit, OnDestroy {
  showForm: boolean = true;
  containerID: string | undefined = "";
  containerData: any;

  private route = inject(ActivatedRoute);
  private containerService = inject(ContainerService);
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private logger: LoggerService
  ) {}

  ngOnInit(): void {
    this.getByContainer();
  }

  getByContainer(): void {
    this.route.queryParams.subscribe((params) => {
      this.containerID = params["id"];
      if (Number(this.containerID) > 0) {
        this.containerService
          .getByContainer()
          .pipe(takeUntil(this.destroy$))
          .subscribe({
            next: (data: any) => {
              this.containerData = data[0];
            },
            error: (error) => {
              this.logger.error(error);
            },
          });
      }
      // else{
      // }
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
