import { Component } from '@angular/core';
import { InventoryFileViewComponent } from "../inventory-file-view/inventory-file-view.component";
import { SparesService } from '../../../../services/spares.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-inventory-po-view',
  standalone: true,
  imports: [InventoryFileViewComponent],
  templateUrl: './inventory-po-view.component.html',
  styleUrl: './inventory-po-view.component.css'
})
export class InventoryPoViewComponent {
  fileData: any;  
  fileId: string;
  constructor(private spare: SparesService,private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.fileId = params['id'];
    });
debugger
    this.spare.getInventoryListById(this.fileId).subscribe(
      (data: any) => {
        this.fileData = data[0];
        console.log( this.fileData);
        
      },
      (error: any) => {
        console.error('Error fetching gas tool data:', error);
      }
    );
    }


}
