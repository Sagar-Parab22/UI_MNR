import { CommonModule } from "@angular/common";
import { Component, inject, Input } from "@angular/core";
import { ModeCodeItemComponent } from "./mode-code-item/mode-code-item.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../../services/masters.service";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../../../shared/components/records-per-page/records-per-page.component";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { DataSharingService } from "../services/modecode.service";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";

@Component({
  selector: "app-mode-code-list",
  standalone: true,
  imports: [
    CommonModule,
    ModeCodeItemComponent,
    NzIconModule,
    PaginationComponent,
    PaginationComponent,
    RecordsPerPageComponent,
    ReactiveFormsModule,
  ],
  templateUrl: "./mode-code-list.component.html",
  styleUrl: "./mode-code-list.component.css",
})
export class ModeCodeListComponent {
  rows: any[] = [];
  allRows: any[] = [];
  @Input() modeCodeSetId!: number | string;
  @Input() isEditable: boolean = false;
  filterForm: FormGroup;
  fb: FormBuilder = inject(FormBuilder);
  pageSize = 10;
  currentPage = 1;
  filteredRows: any[] = [];
  originalRows: any[] = [];
  SharingService = inject(DataSharingService);
  successMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  editingRowId: number | null = null;

  constructor(
    private masterService: MastersService,
    private sharedService: SharedDataService
  ) {}

  ngOnInit(): void {
    this.getModeCode(this.modeCodeSetId);

    this.filterForm = this.fb.group({
      search: [""],
      status: ["All"],
    });

    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.filterForm.get("search")!.valueChanges.subscribe((value) => {
      this.applyFilter(value);
    });
    this.SharingService.dataListSource.subscribe((data: any) => {
      if (data) {
        this.rows = data;
        this.originalRows = [...data];
        this.filteredRows = [...data];
        this.updatePagedRows();
      }
    });
    this.masterService
      .getModeCodeList(this.modeCodeSetId)
      .subscribe((data: any[]) => {
        this.rows = data;
        this.originalRows = [...data];
        this.filteredRows = [...data];
        this.updatePagedRows();
      });
  }

  applyFilter(searchTerm: string): void {
    searchTerm = searchTerm.toLowerCase();

    const filteredRows = this.allRows.filter((row) =>
      Object.values(row).some(
        (val) =>
          val != null && val.toString().toLowerCase().includes(searchTerm)
      )
    );

    this.rows = filteredRows;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  toggleEdit(id: number) {
    this.editingRowId = this.editingRowId === id ? null : id;
  }

  getModeCode(modeCodeSetId: number | string): void {
    if (!modeCodeSetId) {
      return;
    }

    this.masterService.getModeCodeList(modeCodeSetId).subscribe({
      next: (data) => {
        this.allRows = [...data];
        this.rows = [...data];
        this.filteredRows = [...data];
        this.currentPage = 1;
        this.updatePagedRows();
      },
      error: (error) => {
        console.error("Error fetching mode code list:", error);
      },
    });
  }

  updatePagedRows(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.filteredRows = this.rows.slice(startIndex, endIndex);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePagedRows();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  onStatusChange(event: Event): void {
    const selectedStatus = (event.target as HTMLSelectElement).value;
    this.filterForm.get("status")?.setValue(selectedStatus);

    const statusValue = selectedStatus.toLowerCase();

    if (statusValue === "all") {
      this.rows = [...this.allRows];
    } else {
      const isActive = statusValue === "active";
      this.rows = this.allRows.filter((row) => row.IsActive === isActive);
    }

    this.currentPage = 1;
    this.updatePagedRows();
  }

  togglePanel(index: number): void {
    this.rows[index].expanded = !this.rows[index].expanded;
  }

  onCancelEdit(): void {
    this.editingRowId = null;
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.Code; // adjust if key is different
    this.pendingDeleteId = row.ID;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.ID) {
      this.masterService
        .deleteModeCodeSetList(this.modeCodeSetId, this.pendingDeleteRow.ID)
        .subscribe({
          next: () => {
            this.deleteMessage = `${this.pendingDeleteRow.Code} deleted successfully.`;
            this.getModeCode(this.modeCodeSetId); // Refresh table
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
}
