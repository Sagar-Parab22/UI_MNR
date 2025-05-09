import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ModeCodeItemComponent } from './mode-code-item/mode-code-item.component';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { MastersService } from '../../../../services/masters.service';

@Component({
  selector: 'app-mode-code-list',
  standalone: true,
  imports: [CommonModule, ModeCodeItemComponent, NzIconModule],
  templateUrl: './mode-code-list.component.html',
  styleUrl: './mode-code-list.component.css',
})
export class ModeCodeListComponent {

  rows: any[] = [];
  @Input() modeCodeSetId!: number|string;

  constructor(private masterService:MastersService) { }

  ngOnInit(): void {
    this.getModeCode(this.modeCodeSetId);
  }
  
  getModeCode(modeCodeSetId: number | string): void {
    debugger
    if (!modeCodeSetId) {
      console.log('Mode Code Set ID is not provided.');
      return;
    }
    this.masterService.getModeCodeList(modeCodeSetId).subscribe({
      next: (data) => {
        this.rows = data.map((item: any) => ({ ...item, expanded: false }));
      },
      error: (error) => {
        console.error('Error fetching mode code list:', error);
      }
    });
  }
  


  togglePanel(index: number): void {
    this.rows[index].expanded = !this.rows[index].expanded;
  }
}
