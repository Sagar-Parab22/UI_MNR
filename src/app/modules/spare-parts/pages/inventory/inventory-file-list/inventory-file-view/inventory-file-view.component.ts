import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SparesService } from '../../../../services/spares.service';

@Component({
  selector: 'app-inventory-file-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-file-view.component.html',
  styleUrl: './inventory-file-view.component.css'
})
export class InventoryFileViewComponent {
@Input()
public isTableView: boolean = true;

fileData: any;
fileId: any;
fileList: any[] = [];
partList: any[] = [];
constructor(private spare: SparesService, 
  private route: ActivatedRoute, 
  private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.fileId = params['id'];
 
      if (this.fileId) {
        // First, try to get data for approved items
        this.spare.uploadSparePart(this.fileId, true).subscribe({
          next: (data: any) => {
            if (data && data.length > 0) {
              // This is an approved item - data contains both header and line items
              this.fileData = data[0]; // Header information
              this.partList = data;    // Line items (same data contains both)
            } else {
              // Try to get data for uploaded items
              this.spare.uploadSparePart(this.fileId, false).subscribe({
                next: (uploadedData: any) => {
                  if (uploadedData && uploadedData.length > 0) {
                    // This is an uploaded item - data contains both header and line items
                    this.fileData = uploadedData[0]; // Header information
                    this.partList = uploadedData;    // Line items (same data contains both)
                  } else {
                    // No data found for ID
                  }
                },
                error: (err) => {
                  // Error fetching uploaded item data - handled silently
                }
              });
            }
          },
          error: (error: any) => {
            // Error fetching approved item data - trying fallback
            // If approved item fails, try uploaded item
            this.spare.uploadSparePart(this.fileId, false).subscribe({
              next: (uploadedData: any) => {
                if (uploadedData && uploadedData.length > 0) {
                  this.fileData = uploadedData[0]; // Header information
                  this.partList = uploadedData;    // Line items (same data contains both)
                }
              },
              error: (err) => {
                // Error fetching uploaded item data (fallback) - handled silently
              }
            });
          }
        });
      }
    });
  }

  getBack(){
    this.router.navigate(['/spares/inventory/po-view'],{queryParams: {id: this.fileId}});
  }
}

