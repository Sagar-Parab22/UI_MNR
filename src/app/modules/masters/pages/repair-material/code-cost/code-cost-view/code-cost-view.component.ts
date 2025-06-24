import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { MastersService } from '../../../../services/masters.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-code-cost-view',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './code-cost-view.component.html',
  styleUrl: './code-cost-view.component.css'
})
export class CodeCostViewComponent {
  codeCostData: any;


  codeCostId: string;
  userName: string;
  route = inject(ActivatedRoute);  
  master = inject(MastersService);  
  router = inject(Router);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.codeCostId = params['id'];
    });

    this.master.viewCodeCostById(this.codeCostId).subscribe(
      (data: any) => {
        this.codeCostData = data[0];
      },
      (error: any) => {
        console.error('Error fetching component data:', error);
      }
    );
    const userData = JSON.parse(localStorage.getItem('UserDetails') || '{}');
    this.userName = userData.DisplayName;
    }

    editCodeCost(){
      this.router.navigate(['masters/repair-material/code-cost/add-component'], { queryParams: { id: this.codeCostId } });
    }
  }

