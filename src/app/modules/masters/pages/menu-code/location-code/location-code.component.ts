import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AddLocationComponent } from './add-location/add-location.component';
import { ListLocationComponent } from './list-location/list-location.component';

@Component({
  selector: 'app-location-code',
  standalone: true,
  imports: [AddLocationComponent, ListLocationComponent],
  templateUrl: './location-code.component.html',
  styleUrl: './location-code.component.css',
})
export class LocationCodeComponent {}
