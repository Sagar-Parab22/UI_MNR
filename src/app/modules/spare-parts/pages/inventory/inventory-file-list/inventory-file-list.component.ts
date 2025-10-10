// import { CommonModule } from '@angular/common';
// import { Component, inject, OnInit } from '@angular/core';
// import { RouterLink } from '@angular/router';
// import { NzIconModule } from 'ng-zorro-antd/icon';
// import { SparesService } from '../../../services/spares.service';

// @Component({
//   selector: 'app-inventory-file-list',
//   standalone: true,
//   imports: [CommonModule, RouterLink, NzIconModule],
//   templateUrl: './inventory-file-list.component.html',
//   styleUrl: './inventory-file-list.component.css',
// })
// export class InventoryFileListComponent implements OnInit{
//   rows: any[] = [];
//   editingIndex: number | null = null;
//   SparesService = inject(SparesService)

//   constructor(private sparesService: SparesService) {}

//   ngOnInit(): void {
//     this.loadInventoryListData();
//   }

//   loadInventoryListData(): void {
//     this.sparesService.getInventoryList().subscribe(
//       (data: any[]) => {
//         this.rows = data;
//       },
//     );
//   }

// }
import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SparesService } from "../../../services/spares.service";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { BehaviorSubject } from "rxjs";
import { TableColumnSort } from "../../../models/table-col-sort";
import { LIST_INVENTORY_LISTS_COLUMNS } from "../../../../masters/table-configs/list-inventoryFile.column";
import { ExcelExportService } from "../../../../../shared/components/export-excel/export-excel.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-inventory-file-list",
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NzIconModule,
    SortableTableComponent,
    ReactiveFormsModule,
    StatusMessageComponent,
  ],
  templateUrl: "./inventory-file-list.component.html",
  styleUrls: ["./inventory-file-list.component.css"], // Fixed typo (styleUrl -> styleUrls)
})
export class InventoryFileListComponent implements OnInit {
  sparePartsList$ = new BehaviorSubject<any[]>([]);
  rows: any[] = []; // Ensured rows is always an array
  editingIndex: number | null = null;
  filterForm: FormGroup;
  columns: TableColumnSort[] = LIST_INVENTORY_LISTS_COLUMNS;
  filteredRows = []; // after search
  paginatedRows = []; // after pagination
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;
  filteredRow: any[] = [];
  fb: FormBuilder = inject(FormBuilder);
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  sharedService2 = inject(SharedDataService2);

  constructor(
    private sparesService: SparesService,
    private router: Router,
    private route: ActivatedRoute,
    private excelExportService: ExcelExportService
  ) {}

  ngOnInit(): void {
    this.sharedService2.refresh$.subscribe(() => {
      this.loadInventoryListData();
    });

    this.filterForm = this.fb.group({
      searchTerm: [""],
    });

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

    this.sharedService2.refresh$.subscribe(() => {
      this.sparePartsList$.subscribe((data) => {
        this.filteredRow = data;
      });
      const id = this.route.snapshot.queryParamMap.get("id");
    });
  }

  loadInventoryListData(): void {
    this.sparesService.getInventoryList().subscribe({
      next: (data) => {
        const formatted = Array.isArray(data)
          ? data
          : typeof data === "object"
          ? Object.values(data)
          : [];
        this.sparePartsList$.next(formatted);
      },
      error: (err) => {
        // Error loading inventory list - handled silently
        this.sparePartsList$.next([]);
      },
    });
  }

  handleLinkClick(row: any): void {
    if (!row || !row.id) {
      console.error("No row or ID found");
      return;
    }

    // Determine if this is an approved item based on status
    const isApproved = row.status === 'Approved';
    this.sparesService.uploadSparePart(row.id, isApproved).subscribe({
      next: (response) => {
        // Navigate to po-view page with the file ID
        this.router.navigate(["/spares/inventory/po-view"], {
          queryParams: { id: row.id },
        });
      },
      error: (error) => {
        // Upload failed - handled silently
      },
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

    const filteredData = (this.filteredRow || []).map((row: any) => {
      const filteredRow: any = {};
      visibleColumnKeys.forEach((key) => {
        filteredRow[columnLabels[key]] = row[key];
      });
      return filteredRow;
    });

    this.excelExportService.exportAsExcelFile(
      filteredData,
      "SparePartInventoryFileList"
    );
  }
}
