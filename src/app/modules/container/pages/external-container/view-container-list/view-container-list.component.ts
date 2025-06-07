import { CommonModule } from "@angular/common";
import { Component, OnInit, OnDestroy, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { PaginationComponent } from "../../../../../shared/components/pagination/pagination.component";
import { Router } from "@angular/router";
import { BaseApiService } from "../../../../../shared/service/base-api.service";
import { map, Observable, of, Subject, takeUntil } from "rxjs";
import { EstimateCreationListService } from "../../../services/estimation_creation_list.service";
import { ContainerService } from "../../../services/container.service";
import { LIST_EXTERNAL_CONTAINERS_COLUMNS } from "../../../table-configs/external-containers.columns";
import { TableColumnSort } from "../../../../masters/models/table-col-sort";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";

@Component({
  selector: "app-view-container-list",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    PaginationComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./view-container-list.component.html",
  styleUrl: "./view-container-list.component.css",
})
export class ViewContainerListComponent implements OnInit, OnDestroy {
  containerList: any[] = [];
  searchForm: FormGroup;
  private destroy$ = new Subject<void>();
  ContainerListData$ = new Observable<any>();
  private containerService = inject(ContainerService);
  columns: TableColumnSort[] = LIST_EXTERNAL_CONTAINERS_COLUMNS;
  successMessage: string | null = null;
  sharedService = inject(SharedDataService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService2 = inject(SharedDataService2);
  statusType: "success" | "error" = "success";
  statusMessage: string | null = null;
  estimationStatusList: any[] = [];
  DepotContainerListRaw: any[] = [];

  constructor(private baseApiService: BaseApiService, private router: Router) {}

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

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
    // this.sharedService.successMessage$
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe((message) => {
    //     this.successMessage = message;

    //     if (message) {
    //       setTimeout(() => {
    //         this.successMessage = null;
    //         this.sharedService.clearSuccessMessage();
    //       }, 5000); // auto-clear after 5 sec
    //     }
    //   });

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

    // Subscribe to refresh trigger
    this.sharedService2.refresh$
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.ContainerListData$ = this.containerService.getEstimationList();
      });
  }

  // fetchEstimationList(): void {
  //   // this.containerService.getEstimationList().pipe(takeUntil(this.destroy$)).subscribe((data: any) => {
  //   //   console.log(data);
  //   //   this.containerList = data;
  //   this.ContainerListData$ = this.containerService
  //     .getEstimationList()
  //     .pipe
  //     // map(locations => {
  //     //   if (status === 'Active') {
  //     //     return locations.filter(loc => loc.IsActive === true);
  //     //   } else if (status === 'InActive') {
  //     //     return locations.filter(loc => loc.IsActive === false);
  //     //   }
  //     //   return locations;
  //     // })
  //     ();
  // }

  fetchEstimationList(): void {
    this.containerService.getEstimationList().subscribe({
      next: (data) => {
        this.ContainerListData$ = of(data);
        this.DepotContainerListRaw = data;
      },
      error: (err) => {
        console.error("Error fetching containers:", err);
      },
    });
  }

  fetchEstimationStatus() {
    debugger;
    const selectedStatus = this.searchForm.get("EstimateStatus")?.value;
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

    this.ContainerListData$ = of(filteredData);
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
    this.router.navigate(["/container/add"]);
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["container/view"], {
      queryParams: { id: row.ID },
    });
  }
}
