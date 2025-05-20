import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-view-component',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './view-component.component.html',
  styleUrl: './view-component.component.css'
})
export class ViewComponentComponent implements OnInit{
  componentData: any;


  componentId: string;

  route = inject(ActivatedRoute);  
  master = inject(MastersService);  
  router = inject(Router);


  ngOnInit(): void {
    debugger
    this.route.queryParams.subscribe(params => {
      this.componentId = params['id'];
    });

    this.master.viewComponentById(this.componentId).subscribe(
      (data: any) => {
        this.componentData = data[0];
        console.log( this.componentData);
        
      },
      (error: any) => {
        console.error('Error fetching component data:', error);
      }
    );
    }

    editComponent(){
      this.router.navigate(['/masters/component/add-component'], { queryParams: { id: this.componentId } });
    }
  }


