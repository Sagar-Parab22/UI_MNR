import { Component } from '@angular/core';
import { AddComponentComponent } from './add-component/add-component.component';
import { ListComponentComponent } from './list-component/list-component.component';

@Component({
  selector: 'app-component-code',
  standalone: true,
  imports: [AddComponentComponent, ListComponentComponent],
  templateUrl: './component-code.component.html',
  styleUrl: './component-code.component.css',
})
export class ComponentCodeComponent {}
