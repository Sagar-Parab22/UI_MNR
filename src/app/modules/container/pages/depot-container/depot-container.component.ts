import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Observable, of } from "rxjs";
import { SharedDataService } from "../../../../shared/service/shared-data.service";
import { TableColumnSort } from "../../../masters/models/table-col-sort";
import { LIST_EXTERNAL_CONTAINERS_COLUMNS } from "../../table-configs/external-containers.columns";
import { BaseApiService } from "../../../../shared/service/base-api.service";
import { SortableTableComponent } from "../../../../shared/components/sortable-table/sortable-table.component";
import { ContainerService } from "../../services/container.service";
import { LIST_DEPOT_CONTAINERS_COLUMNS } from "../../table-configs/depot-containers.columns";
import { LoaderComponent } from "../../../../shared/components/loader/loader.component";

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
  fb: FormBuilder = inject(FormBuilder);
  private containerService = inject(ContainerService);
  canEditRow = true;
  loading: boolean = true;

  constructor(private baseApiService: BaseApiService, private router: Router) {}

  ngOnInit(): void {
    this.sharedService.refresh$.subscribe(() => {
      this.fetchEstimationList();
    });

    this.searchForm = this.fb.group({
      search: [""],
    });

    // Subscribe to success message stream
    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      if (message) {
        setTimeout(() => {
          this.successMessage = null;
          this.sharedService.clearSuccessMessage();
        }, 5000); // auto-clear after 5 sec
      }
    });

    // Subscribe to refresh trigger
    this.sharedService.refresh$.subscribe(() => {
      this.DepotContainerListData$ = this.containerService.getDepotContainers();
    });
  }

  fetchEstimationList(): void {
    this.loading = true;

    this.containerService.getDepotContainers().subscribe({
      next: (data) => {
        this.DepotContainerListData$ = of(data); // wrap in `of()` if needed for async pipe
        this.loading = false;
      },
      error: (err) => {
        console.error("Error fetching containers:", err);
        this.loading = false;
      },
    });
  }

  addNewContainer() {
    this.router.navigate(["container/depot/add"]);
  }

  editRow(row: any): void {
    debugger;
    this.router.navigate(["container/depot/edit"], {
      queryParams: { id: row.ContainerNo },
    });
  }

  handleLinkClick(row: any): void {
    debugger;
    this.router.navigate(["container/depot/view"], {
      queryParams: { id: row.ContainerNo },
    });
  }
}
