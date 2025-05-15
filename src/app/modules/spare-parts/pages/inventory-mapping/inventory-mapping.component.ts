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
  tableData: any[];
  expandedRows: { [key: number]: boolean } = {};
  sparesService = inject(SparesService);
  childMappings: { [StockPartCode: string]: any[] } = {};

  constructor(private router: Router) { }
  ngOnInit(): void {
    this.loadInventoryMappings();
  }

  loadInventoryMappings(): void {
    this.sparesService.getInventoryMappingList().subscribe((data) => {
      this.tableData = data;
    });
  }

  toggleRow(index: number): void {
    const StockPartCode = this.tableData[index].StockPartCode;
    const OperatorID = this.tableData[index].OperatorID;
    const SiteId = 4;
    this.expandedRows[index] = !this.expandedRows[index];

    if (this.expandedRows[index] && !this.childMappings[StockPartCode] && !this.childMappings[OperatorID] && !this.childMappings[SiteId]) {
      this.sparesService.getChildMappings(StockPartCode, OperatorID, SiteId).subscribe((data) => {
        debugger
        this.childMappings[StockPartCode] = data;
        console.log(data);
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

  downloadStock(): void {
    debugger
    this.sparesService.downloadInventory().subscribe({
      next: (blob: Blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'StockMapping.xlsx';
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Download failed:', err);
        alert('Failed to download inventory file.');
      }
    });
  }

  editRow() {
  
  }
  deleteRow() {

  }

}
