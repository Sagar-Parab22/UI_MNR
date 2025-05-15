import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { TabsComponent } from '../../../tabs/tabs.component';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EstimateCreationService } from '../../../services/estimate_creation.service';
import { ContainerService } from '../../../services/container.service';

@Component({
  selector: 'app-view-container',
  standalone: true,
  imports: [CommonModule, TabsComponent, NzIconModule, ReactiveFormsModule],
  templateUrl: './view-container.component.html',
  styleUrl: './view-container.component.css',
})
export class ViewContainerComponent implements OnInit {

  showForm: boolean = true;
  containerID: string | undefined = '';
  containerData: any;

  private route = inject(ActivatedRoute);
  private containerService = inject(ContainerService);


  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

    constructor(
      private fb: FormBuilder,
      private router: Router,
    ) { 
    }

    ngOnInit(): void {
      this.getByContainer();
    }

    getByContainer(): void {
      this.route.queryParams.subscribe(params => {
        this.containerID = params['id'];
        if(Number(this.containerID) > 0 ){
          // this.operationType = 'Edit';
          
          this.containerService.getByContainer().subscribe(
            (data: any) => {
              this.containerData = data[0];
              console.log(this.containerData);
            },
            (error) => {
              console.error('Error fetching component data:', error);
            }
          );
        }
        else{
          // this.operationType = 'Add';
        }
      });
    }

    
}
