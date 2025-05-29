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

  getBack(){
    this.router.navigate(['/spares/inventory/po-view'],{queryParams: {id: this.fileId}});
  }
}

