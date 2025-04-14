import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-inventory-file-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-file-view.component.html',
  styleUrl: './inventory-file-view.component.css'
})
export class InventoryFileViewComponent {
@Input()
public isTableView: boolean = true;
}
