import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_COMPONENT_COLUMNS } from "../../../../table-configs/list-component.columns";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { ComponentResponse } from "../../../../models/component-code/list-component.interface";
import { LoaderComponent } from "../../../../../../shared/components/loader/loader.component";

@Component({
  selector: "app-list-component",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
    LoaderComponent,
  ],
  templateUrl: "./list-component.component.html",
  styleUrl: "./list-component.component.css",
})
export class ListComponentComponent {
  searchForm: FormGroup;
  componentData$ = new Observable<any>();
  loading: boolean = false;

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;

  columns: TableColumnSort[] = LIST_COMPONENT_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Initialize the filter form
    this.searchForm = this.fb.group({
      search: [""],
      status: ["All"],
      recordsPerPage: [10],
      currency: ["All"],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();

    this.sharedService.refresh$.subscribe(() => {
      this.getComponent();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });
  }

  editRow(row: any): void {
    this.router.navigate(["masters/component/add-component"], {
      queryParams: { id: row.ID },
    });
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["masters/component/view"], {
      queryParams: { id: row.ID },
    });
  }

  // deleteRow(row: any): void {
  //   const confirmDelete = confirm(
  //     `Are you sure you want to delete ${row.componentCode}?`
  //   );
  //   if (confirmDelete) {
  //     console.log('Deleting row:', row);
  //   }
  // }

  // deleteRow(row: any): void {
  //   console.log('Deleting row:', row);
  //   this.masterService.deleteComponent(row.ID)
  //     .subscribe({
  //       next: (res) => {
  //         console.log('Delete successful:', res);
  //         this.getComponent();
  //       },
  //       error: (err) => {
  //         console.error('Delete failed:', err);
  //       }
  //     });
  // }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getComponent();
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.currencyCode; // adjust if key is different
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService.deleteComponent(this.pendingDeleteRow.ID).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.currencyCode} deleted successfully.`;
          this.getComponent();
          this.clearDeletePrompt();
        },
        error: (err) => {
          console.error("Delete failed:", err);
          this.clearDeletePrompt();
        },
      });
    }
  }

  cancelDelete(): void {
    this.clearDeletePrompt();
  }

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }

  deleteRow(row: any): void {
    this.pendingDeleteRow = row;
  }

  getComponent() {
    this.loading = true;
    const status = this.searchForm.get("status")?.value;
    this.componentData$ = this.masterService.viewComponent().pipe(
      map((components: ComponentResponse[]) => {
        if (status === "Active") {
          return components.filter((comp) => comp.IsActive);
        } else if (status === "InActive") {
          return components.filter((comp) => !comp.IsActive);
        }
        return components;
      })
    );
    this.loading = false;
    console.log(this.componentData$);
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {
      console.log("Form changes:", values);
    });
  }
}
