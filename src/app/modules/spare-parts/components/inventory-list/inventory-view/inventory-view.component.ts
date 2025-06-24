import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SparesService } from '../../../services/spares.service';
import { CommonModule } from '@angular/common';
import { VendorListComponent } from '../../vendor-list/vendor-list.component';
import { VendorFormItem } from '../../../models/vendor/vendor.interface';

@Component({
  selector: 'app-inventory-view',
  standalone: true,
  imports: [RouterLink, CommonModule, VendorListComponent],
  templateUrl: './inventory-view.component.html',
  styleUrl: './inventory-view.component.css',
})
export class InventoryViewComponent {

  partNo: string | null = null;
  SparesService = inject(SparesService);
  partDetails: any;
  inventoryID: number;
  vendorForms: VendorFormItem[] = [];
  userName: string;

  constructor(private route: ActivatedRoute, private router:Router) {}

   ngOnInit(): void {
     
    this.route.queryParams.subscribe(params => {
      this.inventoryID = params['id'];
    });
    this.fetchPartDetails();
    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
  }

  fetchPartDetails(): void {
     
    this.SparesService.getPartById(this.inventoryID).subscribe({
      next: (data: any[]) => {
        this.partDetails = data;
        this.partDetails.PartNo = data[0].PartNo;
        this.partDetails.PartName = data[0].PartName;
        this.partDetails.PartDescription = data[0].PartDescription;
        this.partDetails.PartType = data[0].PartType;
        this.partDetails.PartCategory = data[0].PartCategory;
        this.partDetails.PartSubCategory = data[0].PartSubCategory;
        this.partDetails.CedexCode = data[0].CedexCode;
        this.partDetails.IsRefrigerant = data[0].IsRefrigerant;
        this.partDetails.GasType = data[0].GasType;
        this.partDetails.MaxQuantity = data[0].MaxQuantity;
        this.partDetails.IsConsumable = data[0].IsConsumable;
        this.partDetails.CrtDate = data[0].CrtDate;
        this.partDetails.MdDate = data[0].MdDate;
        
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

  onVendorsUpdated(vendors: VendorFormItem[]): void {
    this.vendorForms = vendors;
  }

  editVendor(vendor: VendorFormItem): void {
    // Handle vendor edit
    console.log('Edit vendor:', vendor);
  }
}
