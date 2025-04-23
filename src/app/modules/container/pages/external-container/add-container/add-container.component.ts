import { Location } from '@angular/common';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-add-container',
  standalone: true,
  imports: [],
  templateUrl: './add-container.component.html',
  styleUrl: './add-container.component.css'
})
export class AddContainerComponent {

  location = inject(Location);

  goBack(event: Event) {
    event.preventDefault(); // ⛔ Prevents default anchor navigation
    this.location.back();
  }

}
