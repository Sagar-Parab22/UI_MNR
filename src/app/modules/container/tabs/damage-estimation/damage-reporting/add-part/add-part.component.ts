import { Component, Input } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-add-part',
  standalone: true,
  imports: [NzIconModule],
  templateUrl: './add-part.component.html',
  styleUrl: './add-part.component.css',
})
export class AddPartComponent {
  @Input() partIndex!: number;
}
