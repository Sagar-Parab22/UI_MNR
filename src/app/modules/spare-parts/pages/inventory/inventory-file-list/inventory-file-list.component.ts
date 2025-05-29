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

@Component({
  selector: "app-inventory-file-list",
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    NzIconModule,
    SortableTableComponent,
    ReactiveFormsModule,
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
  fb: FormBuilder = inject(FormBuilder);

  constructor(
    private sparesService: SparesService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.loadInventoryListData();
    this.filterForm = this.fb.group({
      searchTerm: [""],
    });
    const id = this.route.snapshot.queryParamMap.get("id");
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
        console.error("Error loading inventory list:", err);
        this.sparePartsList$.next([]);
      },
    });
  }

  handleLinkClick(row: any): void {
    if (!row || !row.id) {
      console.error("No row or ID found");
      return;
    }

    this.sparesService.uploadSparePart(row.id).subscribe({
      next: (response) => {
        console.log("Upload successful:", response);
        // Navigate to po-view page with the file ID
        this.router.navigate(["/spares/inventory/po-view"], {
          queryParams: { id: row.id },
        });
      },
      error: (error) => {
        console.error("Upload failed:", error);
      },
    });
  }
}
