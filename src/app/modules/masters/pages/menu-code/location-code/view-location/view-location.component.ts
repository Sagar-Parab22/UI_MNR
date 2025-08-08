import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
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
  mapComponentCodeList: { value: string; text: string }[] = [];
  repairItemMappingList: { value: string; text: string }[] = [];

  locationId: string;
  userName: string;

  route = inject(ActivatedRoute);  
  master = inject(MastersService);  
  router = inject(Router);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.locationId = params['id'];
    });
    this.viewLocation();

    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
  }

  viewLocation() {
    this.master.viewLocationById(this.locationId).subscribe(
      (data: any) => {
        this.locationData = data;
        this.mapComponentCodeList = data.components?.map((item: any) => ({
          value: item.value,
          text: item.text
        })) || [];
        this.repairItemMappingList = data.repairItems?.map((item: any) => ({
          value: item.value,
          text: item.text
        })) || [];
      }
    );
  }

  back() {
    // Navigate back to menu code with Location Code tab active (index 1)
    this.router.navigate(['/masters/menu-code'], { 
      queryParams: { activeTab: 1 } 
    });
  }

  editLocation(){
    this.router.navigate(['/masters/location/add-location'], { 
      queryParams: { id: this.locationId } 
    });
  }
}
