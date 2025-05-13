import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-view-location',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule, NzIconModule],
  templateUrl: './view-location.component.html',
  styleUrl: './view-location.component.css',
})
export class ViewLocationComponent {
  locationData: any;
  mapComponentCodeList: string[] = [];
  repairItemMappingList: string[] = [];


  locationId: string;

  route = inject(ActivatedRoute);  
  master = inject(MastersService);  


  ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.locationId = params['id'];
    });
    
    this.master.viewLocationById(this.locationId).subscribe(
      (data: any) => {
        if (Array.isArray(data) && data.length > 0) {
          const location = data[0];
          this.locationData = location;
          this.mapComponentCodeList = location.mapComponentCodeList || [];
          this.repairItemMappingList = location.repairItemMappingList || [];
        } else {
          console.warn('Unexpected or empty location data:', data);
          this.locationData = {};
          this.mapComponentCodeList = [];
          this.repairItemMappingList = [];
        }
      },
      (error: any) => {
        console.error('Error fetching location data:', error);
      }
    );
    
  }
}
