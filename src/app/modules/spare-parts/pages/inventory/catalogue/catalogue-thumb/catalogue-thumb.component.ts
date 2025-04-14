import { Component } from '@angular/core';
import { CatalogueComponent } from "../catalogue.component";
import { CatalogueCardComponent } from "./catalogue-card/catalogue-card.component";

@Component({
  selector: 'app-catalogue-thumb',
  standalone: true,
  imports: [ CatalogueCardComponent],
  templateUrl: './catalogue-thumb.component.html',
  styleUrl: './catalogue-thumb.component.css'
})
export class CatalogueThumbComponent {

}
