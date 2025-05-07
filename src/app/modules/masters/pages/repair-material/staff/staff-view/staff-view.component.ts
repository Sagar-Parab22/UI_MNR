import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MastersService } from '../../../../services/masters.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-staff-view',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './staff-view.component.html',
  styleUrl: './staff-view.component.css'
})
export class StaffViewComponent {
  staffData: any;


  staffId: string;

  route = inject(ActivatedRoute);  
  master = inject(MastersService);  


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.staffId = params['id'];
    });

    this.master.viewStaffById(this.staffId).subscribe(
      (data: any) => {
        this.staffData = data[0];
        console.log( this.staffData);
        
      },
      (error: any) => {
        console.error('Error fetching component data:', error);
      }
    );
    }
  }