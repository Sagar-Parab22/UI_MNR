import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-view-component',
  standalone: true,
  imports: [],
  templateUrl: './view-component.component.html',
  styleUrl: './view-component.component.css'
})
export class ViewComponentComponent {

  componentId: string;

  route = inject(ActivatedRoute);  

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.componentId = params['id'];
    });
  }
}
