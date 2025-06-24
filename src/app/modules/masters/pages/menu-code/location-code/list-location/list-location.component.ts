import { Component, ElementRef, inject, ViewChild } from "@angular/core";
import { NzIconModule } from "ng-zorro-antd/icon";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { Observable, of, Subject } from "rxjs";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_LOCATION_COLUMNS } from "../../../../table-configs/list-location.columns";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { map, takeUntil } from "rxjs/operators";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";

@Component({
  selector: "app-list-location",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
  ],
  templateUrl: "./list-location.component.html",
  styleUrls: ["./list-location.component.css"],
})
export class ListLocationComponent {
  searchForm: FormGroup;
  locationData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true;
  successMessage: string | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  filteredRows: any[] = [];
  columns: TableColumnSort[] = LIST_LOCATION_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);
  @ViewChild("deleteMessage") deleteMessageRef!: ElementRef;

  private readonly destroy$ = new Subject<void>();
  constructor(
    private router: Router,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    // Initialize the filter form
    this.searchForm = this.fb.group({
      searchTerm: [""],
      status: ["All"],
      recordsPerPage: [10],
      currency: ["All"],
    });

    // Implement filtering based on form values
    this.listenToFormChanges();

    this.sharedService.refresh$.subscribe(() => {
      this.getLocation();
    });

    this.sharedService.successMessage$
      .pipe(takeUntil(this.destroy$))
      .subscribe((message) => {
        if (message) {
          this.successMessage = message;
          setTimeout(() => this.sharedService.clearSuccessMessage(), 3000);
        }
      });

    this.locationData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  editRow(row: any): void {
    this.router.navigate(["masters/location/add-location"], {
      queryParams: { id: row.ID },
    });
  }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getLocation();
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["masters/location/view"], {
      queryParams: { id: row.ID },
    });
  }

  cancelDelete(): void {
    this.clearDeletePrompt();
  }

  private clearDeletePrompt(): void {
    this.pendingDeleteRow = null;
  }

  deleteRow(row: any): void {
    this.pendingDeleteRow = row;

    setTimeout(() => {
      if (this.deleteMessageRef && this.deleteMessageRef.nativeElement) {
        const element = this.deleteMessageRef.nativeElement;
        const extraOffset = 300;

        const topPosition =
          element.getBoundingClientRect().top + window.scrollY - extraOffset;

        window.scrollTo({
          top: topPosition,
          behavior: "smooth",
        });
      }
    }, 100); // wait for DOM to update
  }

  getLocation() {
    const status = this.searchForm.get("status")?.value;
    this.locationData$ = this.masterService.getLocation().pipe(
      // map((locations) => {
      //   if (status === "Active") {
      //     return locations.filter((loc) => loc.IsActive === true);
      //   } else if (status === "InActive") {
      //     return locations.filter((loc) => loc.IsActive === false);
      //   }
      //   return locations;
      // })


      map((locations) => {
        let filteredLocations = locations.filter((loc) => loc.IsActive === true);
        this.locationData$ = of(filteredLocations)
      })
    );
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {;
    });
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.currencyCode; // adjust if key is different
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService.deleteLocation(this.pendingDeleteRow.ID).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.currencyCode} deleted successfully.`;
          this.getLocation();
          this.clearDeletePrompt();
        },
        error: (err) => {
          console.error("Delete failed:", err);
          this.clearDeletePrompt();
        },
      });
    }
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

    this.excelExportService.exportAsExcelFile(filteredData, "LocationList");
  }
}
