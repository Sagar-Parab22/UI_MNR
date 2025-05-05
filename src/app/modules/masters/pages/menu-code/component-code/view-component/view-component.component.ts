import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-view-component',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './view-component.component.html',
  styleUrl: './view-component.component.css'
})
export class ViewComponentComponent {
  componentData: any;


  componentId: string;

  route = inject(ActivatedRoute);  

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.componentId = params['id'];
    });
    
  constructor(private route: ActivatedRoute, private masterService: MastersService) {}
  
  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.componentId = params['id'];
    });
    }
  }
}
