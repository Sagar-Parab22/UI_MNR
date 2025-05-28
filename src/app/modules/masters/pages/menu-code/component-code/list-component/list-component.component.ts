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
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";

@Component({
  selector: "app-list-component",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: "./list-component.component.html",
  styleUrl: "./list-component.component.css",
})
export class ListComponentComponent {
  searchForm: FormGroup;
  componentData$ = new Observable<any>();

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
  filteredRows: any[] = [];

  constructor(
    private router: Router,
    private excelExportService: ExcelExportService
  ) {}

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

    this.componentData$.subscribe((data) => {
      this.filteredRows = data;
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
    console.log(this.componentData$);
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {
      console.log("Form changes:", values);
    });
  }

  exportToExcel(): void {
    const visibleColumnKeys = this.columns.map((col) => col.field);
    const columnLabels = this.columns.reduce(
      (acc: Record<string, string>, col) => {
        acc[col.field] = col.label;
        return acc;
      },
      {}
    );

    const filteredData = (this.filteredRows || []).map((row: any) => {
      const filteredRow: any = {};
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(filteredData, "ComponentList");
  }
}
