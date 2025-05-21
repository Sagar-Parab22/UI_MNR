import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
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
  router = inject(Router);


  ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.staffId = params['id'];
    });

    this.master.viewStaffById(this.staffId).subscribe(
      (data: any) => {
        this.staffData = data[0];
      },
      (error: any) => {
        console.error('Error fetching component data:', error);
      }
    );
    }

    editStaffView(){
      this.router.navigate(['masters/repair-material/staff'], { queryParams: { id: this.staffId } });
    }
  }