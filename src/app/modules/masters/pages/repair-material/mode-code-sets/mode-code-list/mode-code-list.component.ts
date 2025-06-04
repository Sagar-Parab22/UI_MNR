import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { ModeCodeItemComponent } from "./mode-code-item/mode-code-item.component";
import { NzIconModule } from "ng-zorro-antd/icon";
import { MastersService } from "../../../../services/masters.service";
import { PaginationComponent } from "../../../../../../shared/components/pagination/pagination.component";
import { RecordsPerPageComponent } from "../../../../../../shared/components/records-per-page/records-per-page.component";

@Component({
  selector: "app-mode-code-list",
  standalone: true,
  imports: [
    CommonModule,
    ModeCodeItemComponent,
    NzIconModule,
    PaginationComponent,
    PaginationComponent,
    RecordsPerPageComponent,
  ],
  templateUrl: "./mode-code-list.component.html",
  styleUrl: "./mode-code-list.component.css",
})
export class ModeCodeListComponent {
  totalRecords = 150;
  pageSize = 10;
  currentPage = 1;
  rows: any[] = [];
  allRows: any[] = [];
  @Input() modeCodeSetId!: number | string;
  @Input() isEditable: boolean = false;

  editingRowId: number | null = null;

  constructor(private masterService: MastersService) {}

  ngOnInit(): void {
    this.getModeCode(this.modeCodeSetId);
  }
  toggleEdit(id: number) {
    this.editingRowId = this.editingRowId === id ? null : id;
  }
  getModeCode(modeCodeSetId: number | string): void {
    if (!modeCodeSetId) {
      console.log("Mode Code Set ID is not provided.");
      return;
    }

    this.masterService.getModeCodeList(modeCodeSetId).subscribe({
      next: (data) => {
        this.allRows = data.map((item: any) => ({ ...item, expanded: false }));
        this.totalRecords = this.allRows.length;
        this.updatePagedRows();
      },
      error: (error) => {
        console.error("Error fetching mode code list:", error);
      },
    });
  }

  updatePagedRows(): void {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    this.rows = this.allRows.slice(start, end);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
    this.updatePagedRows();
  }

  onPageSizeChange(size: number): void {
    this.pageSize = size;
    this.currentPage = 1;
    this.updatePagedRows();
  }

  togglePanel(index: number): void {
    this.rows[index].expanded = !this.rows[index].expanded;
  }

  onCancelEdit(): void {
    this.editingRowId = null;
  }
}
