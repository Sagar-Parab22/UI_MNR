import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../services/masters.service";
import { map, Observable } from "rxjs";
import { SortIconComponent } from "../../../../../shared/components/sort-icon/sort-icon.component";
import { sortByColumn } from "../../../../../shared/utils/sort.utils";
import { TableColumnSort } from "../../../models/table-col-sort";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import {
  GAS_TOOLS_COLUMNS,
  GAS_TOOLS_ROW_ACTIONS,
} from "../../../table-configs/gas-tools.columns";
import { Router } from "@angular/router";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";

@Component({
  selector: "app-list-gastool",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: "./list-gastool.component.html",
  styleUrl: "./list-gastool.component.css",
})
export class ListGastoolComponent {
  // Declare the filter form group
  filterForm: FormGroup;
  gasToolsData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  filteredRows: any[] = [];

  columns: TableColumnSort[] = GAS_TOOLS_COLUMNS;
  rowActions = GAS_TOOLS_ROW_ACTIONS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);

  constructor(
    private router: Router,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    // Initialize the filter form
    this.filterForm = this.fb.group({
      search: [""],
      status: ["All"],
      recordsPerPage: [10],
      currency: ["All"],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();

    this.sharedService.refresh$.subscribe(() => {
      this.getGasTools();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.gasToolsData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  // Edit row action
  editRow(row: any): void {
    console.log("Editing row:", row);
    this.router.navigate(["masters/gas-tools/add-component"], {
      queryParams: { id: row.ID },
    });
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["masters/gas-tools/view"], {
      queryParams: { id: row.ID },
    });
  }

  // Delete action
  // deleteRow(row: any): void {
  //   const confirmDelete = confirm(
  //     `Are you sure you want to delete ${row.description}?`
  //   );
  //   if (confirmDelete) {
  //     //this.rows = this.rows.filter((r) => r !== row);
  //   }
  // }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.Description;
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService.deleteGasTools(this.pendingDeleteRow.ID).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.Description} deleted successfully.`;
          this.getGasTools();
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

  // getGasTools() {
  //   this.gasToolsData$ = this.masterService.viewGasTools();

  // }

  private listenToFormChanges(): void {
    this.filterForm.valueChanges.subscribe((values) => {
      console.log("Form changes:", values);
    });
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.filterForm.get("status")?.setValue(selectedValue);
    this.getGasTools();
  }

  getGasTools() {
    debugger;
    const status = this.filterForm.get("status")?.value;
    this.gasToolsData$ = this.masterService.viewGasTools().pipe(
      map((locations) => {
        if (status === "Active") {
          return locations.filter((loc) => loc.IsActive === true);
        } else if (status === "InActive") {
          return locations.filter((loc) => loc.IsActive === false);
        }
        return locations;
      })
    );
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

    this.excelExportService.exportAsExcelFile(filteredData, "GasToolList");
  }
}
