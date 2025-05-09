import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-mode-code-item',
  standalone: true,
  imports: [],
  templateUrl: './mode-code-item.component.html',
  styleUrl: './mode-code-item.component.css'
})
export class ModeCodeItemComponent {
  @Input() parentId!: string | number;

  ngOnInit(): void {
    console.log('Received parentId:', this.parentId);
    // use parentId to fetch data here
  }
}
