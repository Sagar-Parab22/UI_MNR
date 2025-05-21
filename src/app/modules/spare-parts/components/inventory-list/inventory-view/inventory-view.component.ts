import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SparesService } from '../../../services/spares.service';
import { VendorListComponent } from "../../vendor-list/vendor-list.component";

@Component({
  selector: 'app-inventory-view',
  standalone: true,
  imports: [RouterLink, VendorListComponent],
  templateUrl: './inventory-view.component.html',
  styleUrl: './inventory-view.component.css',
})
export class InventoryViewComponent {

  partNo: string | null = null;
  SparesService = inject(SparesService);
  partDetails: any;
  inventoryID: number;


  constructor(private route: ActivatedRoute, private router:Router) {}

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
        (data:any) => {
          this.partDetails = data[0];
          console.log('Part details:', this.partDetails);
        },
        (error:any) => {
          console.error('Error fetching part details:', error);
        }
      );

  }

  onReset(){
    this.router.navigate(['/spares/inventory']);
  }
}
