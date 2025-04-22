import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  selector: 'app-list-edi',
  standalone: true,
  imports: [NzIconModule, CommonModule],
  templateUrl: './list-edi.component.html',
  styleUrl: './list-edi.component.css',
})
export class ListEdiComponent {
  rows = Array.from({ length: 2 }, () => ({
    ediType: 'MAERSK',
    frequency: '5 Minutes',
    address: 'afasdfadf@asdsad.com',
    operatorGeoCode: '6BD',
    status: 'Active',
  }));

  constructor(private router: Router) {}
  editRow(row: any): void {
    console.log('Editing row:', row);
    // Implement your logic here
  }

  // Delete action
  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.locationCode}?`
    );
    if (confirmDelete) {
      this.rows = this.rows.filter((r) => r !== row);
    }
  }

  openViewDataTab(row: any) {
    // Here, you can navigate to the view data tab or perform any action with the 'row'
    console.log('Location Code clicked:');
    // Example: Open a new view or tab, maybe pass the data to a new component.
    this.router.navigate(['masters/edi-configuration/edit']);
  }
}
