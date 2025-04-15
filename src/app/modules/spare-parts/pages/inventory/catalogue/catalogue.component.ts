import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CatalogueListComponent } from './catalogue-list/catalogue-list.component';
import { CatalogueThumbComponent } from './catalogue-thumb/catalogue-thumb.component';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CatalogueListComponent,
    CatalogueThumbComponent,
  ],
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.css',
})
export class CatalogueComponent {
  tableViewEnabled: boolean = true; // default to Table View

  isTableView = true;
}
