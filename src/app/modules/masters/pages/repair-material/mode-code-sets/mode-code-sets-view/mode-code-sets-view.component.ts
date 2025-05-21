import { Component, inject } from '@angular/core';
import { AddModeCodeComponent } from "../add-mode-code/add-mode-code.component";
import { ModeCodeListComponent } from "../mode-code-list/mode-code-list.component";
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MastersService } from '../../../../services/masters.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mode-code-sets-view',
  standalone: true,
  imports: [AddModeCodeComponent, ModeCodeListComponent,RouterModule,CommonModule],
  templateUrl: './mode-code-sets-view.component.html',
  styleUrl: './mode-code-sets-view.component.css'
})
export class ModeCodeSetsViewComponent {
  modeCodeSetData:any;
  modeCodeSetId: number | string;

  route = inject(ActivatedRoute);  
  master = inject(MastersService);  
  router = inject(Router);


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.modeCodeSetId = params['id'];
    });

    this.master.viewModeCodeSetById(this.modeCodeSetId).subscribe(
      (data: any) => {
        this.modeCodeSetData = data[0];
        console.log( this.modeCodeSetData);
        
      },
      (error: any) => {
        console.error('Error fetching component data:', error);
      }
    );
    }

    editModeCodeSet(){
      this.router.navigate(['masters/repair-material/mode-code-sets/add-component'], { queryParams: { id: this.modeCodeSetId } });
    }
  }
