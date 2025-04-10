import { Component } from '@angular/core';
import { AddModeCodeComponent } from "../add-mode-code/add-mode-code.component";
import { ModeCodeListComponent } from "../mode-code-list/mode-code-list.component";

@Component({
  selector: 'app-mode-code-sets-view',
  standalone: true,
  imports: [AddModeCodeComponent, ModeCodeListComponent],
  templateUrl: './mode-code-sets-view.component.html',
  styleUrl: './mode-code-sets-view.component.css'
})
export class ModeCodeSetsViewComponent {

}
