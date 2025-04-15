import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-add-part',
  standalone: true,
  imports: [],
  templateUrl: './add-part.component.html',
  styleUrl: './add-part.component.css'
})
export class AddPartComponent {
  @Input() partIndex!: number;
}
