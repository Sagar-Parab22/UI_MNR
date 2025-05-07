import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-inventory-view',
  standalone: true,
  imports: [],
  templateUrl: './inventory-view.component.html',
  styleUrl: './inventory-view.component.css',
})
export class InventoryViewComponent {

  partNo: string | null = null;
  SparesService = inject(SparesService);
  partDetails: any;
  inventoryID: number;


  constructor(private route: ActivatedRoute) {}

  // ngOnInit(): void {
  //   this.partNo = this.route.snapshot.paramMap.get('partNo');
  //   // Now you can use partNo to fetch the data from service
  //   console.log('Viewing PartNo:', this.partNo);
  //   if (this.partNo) {
  //     this.SparesService.getById(this.partNo).subscribe(part => {
  //       this.partDetails = part;
  //     });
  //   }
  // }

  ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.inventoryID = params['id'];
    });


      this.SparesService.getPartById(this.inventoryID).subscribe(
        (data) => {
          this.partDetails = data;
          console.log('Part details:', this.partDetails);
        },
        (error) => {
          console.error('Error fetching part details:', error);
        }
      );

  }
}
