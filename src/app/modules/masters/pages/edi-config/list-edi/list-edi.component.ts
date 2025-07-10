import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { Router, RouterModule } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { TableColumnSort } from "../../../models/table-col-sort";
import { MastersService } from "../../../services/masters.service";
import { SortIconComponent } from "../../../../../shared/components/sort-icon/sort-icon.component";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { LIST_EDI_COLUMNS } from "../../../table-configs/list-edi.columns";
import { EdiResponse } from "../../../models/edi/edi.interface";

@Component({
  selector: "app-list-edi",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    SortIconComponent,
    SortableTableComponent,
    ReactiveFormsModule,
    RouterModule,
  ],
  templateUrl: "./list-edi.component.html",
  styleUrl: "./list-edi.component.css",
})
export class ListEdiComponent implements OnInit {
  operatorForm: FormGroup;
  rows: EdiResponse[] = [];
  canEditRow = true;
  canDeleteRow = true;
  columns: TableColumnSort[] = LIST_EDI_COLUMNS;
  showText: boolean = false;
  selectedOperator: string = "";

  public masterService = inject(MastersService);
  public fb = inject(FormBuilder);
  public router = inject(Router);

  ngOnInit(): void {
    this.initializeForm();
    this.masterService.getOperatorList("4"); // load operators
  }

  private initializeForm(): void {
    this.operatorForm = this.fb.group({
      ID: [""],
      OperatorType: [""],
      EmptyPool: [""],
    });
  }

  onOperatorChange(event: Event): void {
    this.selectedOperator = (event.target as HTMLSelectElement).value;
    if (this.selectedOperator) {
      this.showText = true;
      this.getEdi();
    }
  }

  editRow(row: EdiResponse): void {
    this.router.navigate(["masters/edi-configuration/edit"], {
      queryParams: { id: this.selectedOperator },
    });
  }

  deleteRow(row: EdiResponse): void {
    // if (confirm(`Are you sure you want to delete ${row.OperatorName}?`)) {
    //   this.masterService.deleteEdi(row.ID).subscribe({
    //     next: () => {
    //       this.getEdi();
    //     },
    //     error: (error) => {
    //       console.error('Error deleting EDI:', error);
    //     }
    //   });
    // }
  }

  openViewDataTab(row: EdiResponse): void {
    this.router.navigate(["masters/edi-configuration/view"], {
      queryParams: { id: row.ID },
    });
  }

  getEdi(): void {
    this.masterService.getedi(this.selectedOperator).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.rows = response;
        } else if (response) {
          this.rows = [response];
        } else {
          this.rows = [];
        }

        const firstRow = this.rows[0];
        if (firstRow) {
          this.operatorForm.patchValue({
            OperatorType: firstRow.OperatorType || "",
          });
        }
      },
      error: (error) => {
        console.error("Error fetching EDI data:", error);
      },
    });
  }
}
