import { Component } from '@angular/core';
import { ListEdiComponent } from './list-edi/list-edi.component';

@Component({
  selector: 'app-edi-config',
  standalone: true,
  imports: [ListEdiComponent],
  templateUrl: './edi-config.component.html',
  styleUrl: './edi-config.component.css',
})
export class EdiConfigComponent {}
