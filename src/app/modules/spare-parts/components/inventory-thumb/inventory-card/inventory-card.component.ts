import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { SparesService } from '../../../services/spares.service';

@Component({
  selector: 'app-inventory-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inventory-card.component.html',
  styleUrl: './inventory-card.component.css',
})
export class InventoryCardComponent {

  SparesService = inject(SparesService)
  

  ngOnInit(): void {
    
    this.SparesService.getSpareParts();
  }
}
