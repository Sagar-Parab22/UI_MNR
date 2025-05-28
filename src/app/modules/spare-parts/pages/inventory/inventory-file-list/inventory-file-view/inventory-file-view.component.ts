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

      // 2. Get stock/parts associated with the file
      this.spare.getStock(this.fileId).subscribe({
        next: (data: any[]) => {
          this.partList = Array.isArray(data) ? data : [];
        },
        error: (err) => {
          console.error('Error fetching stock/parts:', err);
        }
      });
    });
  }

  getBack(){
    this.router.navigate(['/spares/inventory/po-view'],{queryParams: {id: this.fileId}});
  }
}

