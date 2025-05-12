import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { PaginationComponent } from '../../../../shared/components/pagination/pagination.component';
import { Router } from '@angular/router';
import { SparesService } from '../../services/spares.service';

@Component({
  selector: 'app-inventory-mapping',
  standalone: true,
  imports: [CommonModule, NzIconModule, PaginationComponent],
  templateUrl: './inventory-mapping.component.html',
  styleUrl: './inventory-mapping.component.css',
})
export class InventoryMappingComponent {
  tableData = new Array(10); // your row data
  expandedRows: { [key: number]: boolean } = {};
  sparesService = inject(SparesService);
  childMappings: { [parentId: number]: any[] } = {};

  constructor(private router: Router) {}
  ngOnInit(): void {
    this.loadInventoryMappings();
  }

  loadInventoryMappings(): void {
    this.sparesService.getInventoryMappingList().subscribe((data) => {
      this.tableData = data;
    });
  }
  
  toggleRow(index: number, parentId: number): void {
    this.expandedRows[index] = !this.expandedRows[index];
  
    if (this.expandedRows[index] && !this.childMappings[parentId]) {
      this.sparesService.getChildMappings(parentId).subscribe((data) => {
        this.childMappings[parentId] = data;
      });
    }
  }

  newMapping() {
    console.log('New Mapping clicked:');
    this.router.navigate(['spares/mapping/add']);
  }

  uploadStock() {
    console.log('Upload Stock clicked:');
    this.router.navigate(['spares/mapping/upload']);
  }
}
