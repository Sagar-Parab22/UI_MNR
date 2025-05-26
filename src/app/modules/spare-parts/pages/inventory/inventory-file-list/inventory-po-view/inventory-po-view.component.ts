import { Component } from '@angular/core';
import { InventoryFileViewComponent } from "../inventory-file-view/inventory-file-view.component";
import { SparesService } from '../../../../services/spares.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-inventory-po-view',
  standalone: true,
  imports: [CommonModule,InventoryFileViewComponent],
  templateUrl: './inventory-po-view.component.html',
  styleUrl: './inventory-po-view.component.css'
})
export class InventoryPoViewComponent {
  fileData: any;
  fileId: any;
  fileList: any[] = [];
  partList: any[] = [];
 
  constructor(private spare: SparesService, private route: ActivatedRoute, private router:Router) { }
 
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.fileId = params['id'];
 
      if (this.fileId) {
        // Get file metadata
        this.spare.getInventoryLists().subscribe({
          next: (data: any) => {
            const matched = data.find((item: any) => item.id === Number(this.fileId));
            if (matched) {
              this.fileData = matched;
            }
          },
          error: (error: any) => {
            console.error('Error fetching inventory file list:', error);
          }
        });
 
        // Get the uploaded spare part data
        this.spare.uploadSparePart(this.fileId).subscribe({
          next: (response: any) => {
            console.log('Upload response:', response);
            if (Array.isArray(response)) {
              this.partList = response;
            } else if (response && typeof response === 'object') {
              this.partList = [response];
            }
            console.log('Part list updated:', this.partList);
          },
          error: (err) => {
            console.error('Error fetching spare part data:', err);
          }
        });
      }
    });
  }
 
  handleClick(): void {
    this.router.navigate(['spares/inventory/file-view'], {
      queryParams: { id: Number(this.fileId) }
    });
  }
 
  onApprove(): void {
    if (!this.fileData?.id) return;
 
    const payload = {
      ID: this.fileData.id,
      IsApproval: true,
      Type:'A',
      Remark: this.fileData.remark || ''
    };
 
    this.spare.inventoryStatusUpdate(payload).subscribe({
      next: () => {
        this.fileData.status = 'Approved';
        alert('Inventory file approved successfully.');
      },
      error: (err) => {
        console.error('Approval failed', err);
        alert('Failed to approve the inventory file.');
      }
    });
  }
 
  onReject(): void {
    if (!this.fileData?.id) return;
 
    const payload = {
      ID: this.fileData.id,
      IsApproval: false,
      Type:'R',
      Remark: this.fileData.remark || ''
    };
 
    this.spare.inventoryStatusUpdate(payload).subscribe({
      next: () => {
        this.fileData.status = 'Rejected';
        alert('Inventory file rejected.');
      },
      error: (err) => {
        console.error('Rejection failed', err);
        alert('Failed to reject the inventory file.');
      }
    });
  }
 
  back(): void {
    this.router.navigate(['spares/inventory']);
  }
}