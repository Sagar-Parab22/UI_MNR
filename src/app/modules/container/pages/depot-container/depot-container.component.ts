import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { map, Observable, of } from "rxjs";
import { SharedDataService } from "../../../../shared/service/shared-data.service";
import { TableColumnSort } from "../../../masters/models/table-col-sort";
import { LIST_EXTERNAL_CONTAINERS_COLUMNS } from "../../table-configs/external-containers.columns";
import { BaseApiService } from "../../../../shared/service/base-api.service";
import { SortableTableComponent } from "../../../../shared/components/sortable-table/sortable-table.component";
import { ContainerService } from "../../services/container.service";
import { LIST_DEPOT_CONTAINERS_COLUMNS } from "../../table-configs/depot-containers.columns";
import { LoaderComponent } from "../../../../shared/components/loader/loader.component";
import { SharedDataService2 } from "../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-depot-container",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    PaginationComponent,
    ReactiveFormsModule,
    SortableTableComponent,
    LoaderComponent,
    StatusMessageComponent,
  ],
  templateUrl: "./depot-container.component.html",
  styleUrl: "./depot-container.component.css",
})
export class DepotContainerComponent {
  DepotContainerList: any[] = [];
  searchForm: FormGroup;
  DepotContainerListData$ = new Observable<any>();
  columns: TableColumnSort[] = LIST_DEPOT_CONTAINERS_COLUMNS;
  successMessage: string | null = null;
  sharedService = inject(SharedDataService);
  sharedService2 = inject(SharedDataService2);
  fb: FormBuilder = inject(FormBuilder);
  private containerService = inject(ContainerService);
  canEditRow = true;
  loading = true;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  estimationStatusList: any[] = [];
  DepotContainerListRaw: any[] = [];

  constructor(private baseApiService: BaseApiService, private router: Router) {}

  ngOnInit(): void {
    this.sharedService.refresh$.subscribe(() => {
      this.fetchEstimationList();
    });

    this.searchForm = this.fb.group({
      search: [""],
      EstimateStatus: [""],
    });
    this.loadEstimationStatusList();
    // Subscribe to success message stream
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

    this.sharedService2.refresh$.subscribe(() => {
      this.DepotContainerListData$ = this.containerService.getDepotContainers();
    });
  }

  fetchEstimationList(): void {
    this.loading = true;
    this.containerService.getDepotContainers().subscribe({
      next: (data) => {
        this.DepotContainerListData$ = of(data);
        this.DepotContainerListRaw = data;
        this.loading = false;
      },
      error: (err) => {
        console.error("Error fetching containers:", err);
        this.loading = false;
      },
    });
  }

  fetchEstimationStatus() {
    debugger;
    const selectedStatus = this.searchForm.get("EstimateStatus")?.value;
    this.loading = true;

    let filteredData = this.DepotContainerListRaw;

    if (selectedStatus && selectedStatus !== "" && selectedStatus !== "All") {
      filteredData = filteredData.filter((item) => {
        return (
          (item.EstimateStatus ?? "").toString().toLowerCase().trim() ===
          selectedStatus.toString().toLowerCase().trim()
        );
      });
    }
    debugger;
    console.log("Filtered Data:", filteredData);

    this.DepotContainerListData$ = of(filteredData);
    this.loading = false;
  }

  loadEstimationStatusList(): void {
    this.containerService.getEstimationStatus().subscribe({
      next: (res) => {
        this.estimationStatusList = res;
        console.log("Estimation status list:", this.estimationStatusList);
      },
      error: (err) => {
        console.error("Failed to load Estimation Status list", err);
      },
    });
  }

  onEstimateStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("EstimateStatus")?.setValue(selectedValue);
    this.fetchEstimationStatus();
  }

  addNewContainer() {
    this.router.navigate(["container/depot/add"]);
  }

  editRow(row: any): void {
    this.router.navigate(["container/depot/edit"], {
      queryParams: { id: row.ContainerNo },
    });
  }

  handleLinkClick(row: any): void {
    debugger;
    this.router.navigate(["container/depot/view"], {
      queryParams: { id: row.ID },
    });
  }
}
