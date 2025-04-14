import { Component } from '@angular/core';
import { InventoryFileViewComponent } from "../inventory-file-view/inventory-file-view.component";

@Component({
  selector: 'app-inventory-po-view',
  standalone: true,
  imports: [InventoryFileViewComponent],
  templateUrl: './inventory-po-view.component.html',
  styleUrl: './inventory-po-view.component.css'
})
export class InventoryPoViewComponent {

}
