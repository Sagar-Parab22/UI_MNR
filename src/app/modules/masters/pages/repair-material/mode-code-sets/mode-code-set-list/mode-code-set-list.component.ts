import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { map, Observable } from "rxjs";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { MODE_CODE_SET_COLUMNS } from "../../../../table-configs/mode-code-set.columns";
import { Router } from "@angular/router";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";

@Component({
  selector: "app-mode-code-set-list",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: "./mode-code-set-list.component.html",
  styleUrl: "./mode-code-set-list.component.css",
})
export class ModeCodeSetListComponent {
  searchForm: FormGroup;
  modeCodeSetList$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  filteredRows: any[] = [];
  columns: TableColumnSort[] = MODE_CODE_SET_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;

  constructor(
    private router: Router,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    this.searchForm = this.fb.group({
      searchTerm: [""],
      status: ["All"],
      recordsPerPage: [10],
    });

    this.listenToFormChanges();

    this.sharedService.refresh$.subscribe(() => {
      this.getModeCodeSet();
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.modeCodeSetList$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["masters/repair-material/mode-code-sets/view"], {
      queryParams: { id: row.ID },
    });
  }

  editRow(row: any): void {
    console.log("Editing row:", row);
    this.router.navigate(
      ["masters/repair-material/mode-code-sets/add-component"],
      {
        queryParams: { id: row.ID },
      }
    );
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.Code; // adjust if key is different
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService
        .deleteModeCodeList(this.pendingDeleteRow.ID)
        .subscribe({
          next: () => {
            this.deleteMessage = `${this.pendingDeleteRow.currencyCode} deleted successfully.`;
            this.getModeCodeSet();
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

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {
      console.log("Form changes:", values);
    });
  }

  // getModeCodeSet() {
  //   this.modeCodeSetList$ = this.masterService.viewModeCodeSet();
  // }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getModeCodeSet();
  }

  getModeCodeSet() {
    const status = this.searchForm.get("status")?.value;
    this.modeCodeSetList$ = this.masterService.viewModeCodeSet().pipe(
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

    this.excelExportService.exportAsExcelFile(
      filteredData,
      "RepairModeCodeSetList"
    );
  }
}
