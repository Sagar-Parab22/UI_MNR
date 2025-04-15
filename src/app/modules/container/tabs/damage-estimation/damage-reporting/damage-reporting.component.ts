import { Component } from '@angular/core';
import { UploadImageComponent } from "./upload-image/upload-image.component";
import { AddPartComponent } from './add-part/add-part.component';
import { CommonModule } from '@angular/common';
import { EstimationListComponent } from "./estimation-list/estimation-list.component";

@Component({
  selector: 'app-damage-reporting',
  standalone: true,
  imports: [CommonModule, UploadImageComponent, AddPartComponent, EstimationListComponent],
  templateUrl: './damage-reporting.component.html',
  styleUrl: './damage-reporting.component.css'
})
export class DamageReportingComponent {
  parts: number[] = [];

  addPartComponent(){
    this.parts.push(this.parts.length); 
  }
  removePartComponent(index: number) {
    this.parts.splice(index, 1);
  }
}
