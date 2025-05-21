import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SparesService } from '../../../services/spares.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inventory-view',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './inventory-view.component.html',
  styleUrl: './inventory-view.component.css',
})
export class InventoryViewComponent {

  partNo: string | null = null;
  SparesService = inject(SparesService);
  partDetails: any;
  inventoryID: number;


  constructor(private route: ActivatedRoute, private router:Router) {}

   ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.inventoryID = params['id'];
    });
    this.fetchPartDetails();
  }

  fetchPartDetails(): void {
    debugger
    this.SparesService.getPartById(this.inventoryID).subscribe({
      next: (data: any[]) => {
        this.partDetails = data;
        this.partDetails.PartNo = data[0].PartNo;
        this.partDetails.PartName = data[0].PartName;
        this.partDetails.PartDescription = data[0].PartDescription;
        this.partDetails.PartType = data[0].PartType;
        this.partDetails.PartCategory = data[0].PartCategory;
        this.partDetails.PartSubCategory = data[0].PartSubCategory;
        
        console.log('Fetched part details:', this.partDetails);
      },
      error: (err) => {
        console.error('Error fetching part details:', err);
      }
    });
  }

  editInventory(){
    this.router.navigate(['spares/inventory/add'], { queryParams: { id: this.inventoryID } });
  }

  onReset(){
    this.router.navigate(['/spares/inventory']);
  }
}
