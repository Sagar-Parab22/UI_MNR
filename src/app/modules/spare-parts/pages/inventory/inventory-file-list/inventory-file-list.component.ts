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
 
@Component({
  selector: "app-inventory-file-list",
  standalone: true,
  imports: [CommonModule, RouterLink, NzIconModule],
  templateUrl: "./inventory-file-list.component.html",
  styleUrls: ["./inventory-file-list.component.css"], // Fixed typo (styleUrl -> styleUrls)
})
export class InventoryFileListComponent implements OnInit {
  rows: any[] = []; // Ensured rows is always an array
  editingIndex: number | null = null;
  filteredRows = []; // after search
  paginatedRows = []; // after pagination
  pageSize = 10;
  currentPage = 1;
  totalPages = 1;
 
  constructor(
    private sparesService: SparesService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
 
  ngOnInit(): void {
    this.loadInventoryListData();
    const id = this.route.snapshot.queryParamMap.get("id");
  }
 
  loadInventoryListData(): void {
    debugger;
    this.sparesService.getInventoryList().subscribe(
      (data: any) => {
        // Ensure data is properly formatted as an array
        if (Array.isArray(data)) {
          this.rows = data;
        } else if (data && typeof data === "object") {
          this.rows = Object.values(data); // Convert object to array if needed
        } else {
          this.rows = [];
        }
        console.log("Loaded Inventory Rows:", this.rows);
      },
      (error) => {
        console.error("Error loading inventory list:", error);
        this.rows = [];
      }
    );
  }
 
  handleLinkClick(row: any): void {
    console.log('File clicked:', row);
    console.log('File ID:', row.id);
   
    if (!row || !row.id) {
      console.error('No row or ID found');
      return;
    }
 
    this.sparesService.uploadSparePart(row.id).subscribe({
      next: (response) => {
        console.log('Upload successful:', response);
        // Navigate to po-view page with the file ID
        this.router.navigate(['/spares/inventory/po-view'], {
          queryParams: { id: row.id }
        });
      },
      error: (error) => {
        console.error('Upload failed:', error);
      }
    });
  }
}
 