import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MastersService } from '../../../services/masters.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-gastool',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './view-gastool.component.html',
  styleUrl: './view-gastool.component.css',
})
export class ViewGastoolComponent { 
  gasToolData: any;


  gasToolId: string;
  userName: string;
  route = inject(ActivatedRoute);  
  master = inject(MastersService);  
  router = inject(Router);


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.gasToolId = params['id'];
    });

    this.master.viewGasToolById(this.gasToolId).subscribe(
      (data: any) => {
        this.gasToolData = data[0];
        
      },
      (error: any) => {
        console.error('Error fetching gas tool data:', error);
      }
    );

    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
    }

    editGasTool(){
      this.router.navigate(['masters/gas-tools/add-component'], { queryParams: { id: this.gasToolId } });
    }
  }

