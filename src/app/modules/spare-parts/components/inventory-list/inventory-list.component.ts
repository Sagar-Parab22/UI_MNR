import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { InventoryThumbComponent } from '../inventory-thumb/inventory-thumb.component';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { MastersService } from '../../../masters/services/masters.service';
import { SparesService } from '../../services/spares.service';

@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzIconModule,
    InventoryThumbComponent,
    PaginationComponent,
  ],
  templateUrl: './inventory-list.component.html',
  styleUrl: './inventory-list.component.css',
})
export class InventoryListComponent implements OnInit{
  tableViewEnabled: boolean = false; // default to Table View
  isTableView = true;
  @Input() partNo: any;


    SparesService = inject(SparesService)
  
    SparePartsData: any;
  constructor(private router: Router) {}

  ngOnInit(): void {
    
    this.SparesService.getSpareParts();
  }

  // parts = Array.from({ length: 10 }, () => ({
  //   partCode: 'JK5555',
  //   partName: 'Cooling Unit',
  //   partDescription: 'Machine Part',
  //   cedexCode: '58HD',
  //   refrigerant: 'Yes',
  //   openingQty: 1000,
  //   stockInQty: 1008,
  //   reservedQty: 0,
  //   issuanceQty: 0,
  //   consumedQty: 8,
  //   inWarranty: 250,
  //   noWarranty: 750,
  // }));

  newInventory() {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('New Inventory clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['spares/inventory/add']);
  }

  catalogue() {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('Spare Parts Catalogue clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['spares/inventory/catalogue']);
  }

  goToPartView(partNo: any){
   this.router.navigate(['spares/inventory/loc5', partNo], {
  });

  }




}
