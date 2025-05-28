// import { CommonModule } from '@angular/common';
// import { Component, inject } from '@angular/core';
// import { NzIconModule } from 'ng-zorro-antd/icon';
// import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
// import { Router } from '@angular/router';
// import { SparesService } from '../../../services/spares.service';
// @Component({
//   selector: 'app-pending-approvals',
//   standalone: true,
//   imports: [CommonModule, NzIconModule, PaginationComponent],
//   templateUrl: './pending-approvals.component.html',
//   styleUrl: './pending-approvals.component.css',
// })
// export class PendingApprovalsComponent {

//  // sparesService: any;
//   files: any[];
// SparesService = inject(SparesService)
//   constructor(private router: Router, private sparesService: SparesService) {}

//   ngOnInit(): void {
//     this.loadInventoryListsData();
//   }

//   loadInventoryListsData(): void {
//     this.sparesService.getInventoryLists().subscribe(
//       (data: any[]) => {
//         this.files = data;
//       },
//     );
//   }
//   onFileClick() {
//     console.log('File Name clicked:');
//     this.router.navigate(['spares/inventory/file-view']);
//   }

//   onPO() {
//     console.log('PO Number clicked:');
//     this.router.navigate(['spares/inventory/po-view']);
//   }

//   cancelAction() {
//     this.router.navigate(['']); 
//   }

//   deleteFile(file: any): void {
//     this.files = this.files.filter((f) => f !== file);
//   }
// }

import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-pending-approvals',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './pending-approvals.component.html',
  styleUrls: ['./pending-approvals.component.css'], // Fixed typo (styleUrl -> styleUrls)
})
export class PendingApprovalsComponent {
  files: any[] = []; // Ensure files is always an array

  constructor(private router: Router, private sparesService: SparesService) {}

  ngOnInit(): void {
    this.loadInventoryListsData();
  }

  loadInventoryListsData(): void {
    this.sparesService.getInventoryLists().subscribe(
      (data: any) => {
        // Ensure data is properly formatted as an array
        if (Array.isArray(data)) {
          this.files = data;
        } else if (data && typeof data === 'object') {
          this.files = Object.values(data); // Convert object to array if needed
        } else {
          this.files = [];
        }
        console.log("Loaded Inventory Files:", this.files);
      },
      (error) => {
        console.error("Error loading inventory lists:", error);
        this.files = [];
      }
    );
  }

  onFileClick() {
    console.log('File Name clicked:');
    this.router.navigate(['spares/inventory/file-view']);
  }

  onPO() {
    console.log('PO Number clicked:');
    this.router.navigate(['spares/inventory/po-view']);
  }

  cancelAction() {
    this.router.navigate(['']);
  }

  deleteFile(file: any): void {
    this.files = this.files.filter((f) => f !== file);
  }

  goBack(){
    this.router.navigate(['/spares/inventory']);
  }
}

