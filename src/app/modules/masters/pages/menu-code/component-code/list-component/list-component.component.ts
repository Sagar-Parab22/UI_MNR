import { CommonModule } from "@angular/common";
import { Component, ElementRef, inject, ViewChild } from "@angular/core";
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
import { StatusMessageComponent } from "../../../../../../shared/components/status-message/status-message.component";
import { SharedDataService2 } from "../../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-list-component",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
    StatusMessageComponent,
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
  @ViewChild("deleteMessage") deleteMessageRef!: ElementRef;
  sharedService2 = inject(SharedDataService2);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";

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

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null);
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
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
        next: (response: any) => {
          const message =
            response.description || "Component Code InActive Successfully.";
          const type = response.type === "ERROR" ? "error" : "error";
          this.sharedService2.setStatusMessage(message, type);
          this.statusMessage = message;
          this.statusType = type;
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

  getComponent() {
    const status = this.searchForm.get("status")?.value;
    this.componentData$ = this.masterService.getComponentList().pipe(
      map((components: ComponentResponse[]) => {
        if (status === "Active") {
          return components.filter((comp) => comp.IsActive);
        } else if (status === "InActive") {
          return components.filter((comp) => !comp.IsActive);
        }
        return components;
      })
    );
  }

  private listenToFormChanges(): void {
    this.searchForm.valueChanges.subscribe((values) => {});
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
