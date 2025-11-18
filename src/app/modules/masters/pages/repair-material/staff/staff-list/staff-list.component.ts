import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { map, Observable } from "rxjs";
import { SortIconComponent } from "../../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../../shared/components/sortable-table/sortable-table.component";
import { TableColumnSort } from "../../../../models/table-col-sort";
import { MastersService } from "../../../../services/masters.service";
import { LIST_CONTRACT_COLUMNS } from "../../../../table-configs/list-contract.columns";
import { LIST_REPAIR_STAFF_COLUMNS } from "../../../../table-configs/repair-staff.columns";
import { Router } from "@angular/router";
import { SharedDataService } from "../../../../../../shared/service/shared-data.service";
import { ExcelExportService } from "../../../../../../shared/components/export-excel/export-excel.service";

@Component({
  selector: "app-staff-list",
  standalone: true,
  imports: [
    CommonModule,
    NzIconModule,
    ReactiveFormsModule,
    SortIconComponent,
    SortableTableComponent,
    ReactiveFormsModule,
  ],
  templateUrl: "./staff-list.component.html",
  styleUrl: "./staff-list.component.css",
})
export class StaffListComponent {
  searchForm: FormGroup;
  staffData$ = new Observable<any>();
  repairStaffForm: FormGroup;
  canEditRow = true;
  canDeleteRow = true; //(row: any) => row.canDelete === true;
  successMessage: string | null = null;
  pendingDeleteCode: string | null = null;
  pendingDeleteId: string | number | null = null;
  pendingDeleteRow: any = null;
  deleteMessage: string | null = null;
  filteredRows: any[] = [];

  columns: TableColumnSort[] = LIST_REPAIR_STAFF_COLUMNS;
  masterService = inject(MastersService);
  fb: FormBuilder = inject(FormBuilder);
  sharedService = inject(SharedDataService);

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

    this.repairStaffForm = this.fb.group({
      Code: ["", Validators.required],
      Name: ["", Validators.required],
      CategoryId: ["", Validators.required],
      SkillLevel: ["", Validators.required],
      IsActive: [true],
    });

    this.listenToFormChanges();

    this.sharedService.refresh$.subscribe(() => {
      this.getStaffList();
    });
    this.sharedService.successMessage$.subscribe((message) => {
      this.successMessage = message;

      // Auto-clear after 5 seconds
      if (message) {
        setTimeout(() => this.sharedService.clearSuccessMessage(), 5000);
      }
    });

    this.staffData$.subscribe((data) => {
      this.filteredRows = data;
    });
  }

  editRow(row: any): void {
    this.router.navigate(["masters/repair-material/staff"], {
      queryParams: { id: row.Id },
    });
  }

  handleLinkClick(row: any): void {
    this.router.navigate(["masters/repair-material/staff/view"], {
      queryParams: { id: row.Id },
    });
  }

  promptDelete(row: any): void {
    this.pendingDeleteCode = row.Code;
    this.pendingDeleteId = row.Id;
  }

  confirmDelete(): void {
    if (this.pendingDeleteRow?.Id) {
      this.masterService.deleteStaff(this.pendingDeleteRow.Id).subscribe({
        next: () => {
          this.deleteMessage = `${this.pendingDeleteRow.Code} deleted successfully.`;
          setTimeout(() => {
            this.deleteMessage = null;
          }, 5000);
          this.getStaffList();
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
    this.searchForm.valueChanges.subscribe((values) => {});
  }

  // getStaffList() {
  //   this.staffData$ = this.masterService.getStaffList();
  // }

  onStatusChange(event: Event): void {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.searchForm.get("status")?.setValue(selectedValue);
    this.getStaffList();
  }

  getStaffList() {
    const status = this.searchForm.get("status")?.value;
    this.staffData$ = this.masterService.getStaffList().pipe(
      map((staff) => {
        if (status === "Active") {
          return staff.filter((loc) => loc.IsActive === true);
        } else if (status === "InActive") {
          return staff.filter((loc) => loc.IsActive === false);
        }
        return staff;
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

    this.excelExportService.exportAsExcelFile(filteredData, "RepairStaffList");
  }
}
