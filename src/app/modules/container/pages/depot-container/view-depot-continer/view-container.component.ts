import { Component, inject } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { MastersService } from "../../../../masters/services/masters.service";
import { ContainerService } from "../../../services/container.service";
import { TabsComponent } from "../../../tabs/tabs.component";
import { CommonModule } from "@angular/common";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { LoaderComponent } from "../../../../../shared/components/loader/loader.component";

@Component({
  selector: "app-view-container",
  standalone: true,
  imports: [
    CommonModule,
    TabsComponent,
    NzIconModule,
    ReactiveFormsModule,
    LoaderComponent,
  ],
  templateUrl: "./view-container.component.html",
  styleUrl: "./view-container.component.css",
})
export class ViewDepotContainerComponent {
  depotContainer: any;
  loading: boolean = false;

  depotContainerId: string;
  route = inject(ActivatedRoute);
  constructor(private containerService: ContainerService) {}
  router = inject(Router);

  ngOnInit(): void {
    debugger;
    this.route.queryParams.subscribe((params) => {
      this.depotContainerId = params["id"];
    });

    this.containerService.getContainerById(this.depotContainerId).subscribe(
      (data: any) => {
        this.loading = true;
        this.depotContainer = data[0];
        console.log(this.depotContainer);
        this.loading = false;
      },
      (error: any) => {
        console.error("Error fetching component data:", error);
      }
    );
  }

  editDepotContainer() {
    this.router.navigate(["/container/depot/edit"], {
      queryParams: { id: this.depotContainerId },
    });
  }

  back() {
    this.router.navigate(["/container/depot"]);
  }
}
