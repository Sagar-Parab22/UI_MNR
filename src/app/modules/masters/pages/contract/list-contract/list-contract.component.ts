import { CommonModule } from "@angular/common";
import { Component, inject } from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { Router } from "@angular/router";
import { NzIconModule } from "ng-zorro-antd/icon";
import { Observable, of } from "rxjs";
import { SortableTableComponent } from "../../../../../shared/components/sortable-table/sortable-table.component";
import { TableColumnSort } from "../../../models/table-col-sort";
import { MastersService } from "../../../services/masters.service";
import { LIST_CONTRACT_COLUMNS } from "../../../table-configs/list-contract.columns";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { StatusMessageComponent } from "../../../../../shared/components/status-message/status-message.component";
import { SharedDataService2 } from "../../../../../shared/service/shared-data2.service";

@Component({
  selector: "app-list-contract",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    ReactiveFormsModule,
    SortableTableComponent,
    StatusMessageComponent,
  ],
  templateUrl: "./list-contract.component.html",
  styleUrl: "./list-contract.component.css",
})
export class ListContractComponent {
  editingIndex: number | null = null;
  maerskForm!: FormGroup;
  contractData$ = new Observable<any>();

  canEditRow = true;
  canDeleteRow = true; //(row: any) => row.canDelete === true;
  successMessage: string | null = null;
  messageType: "success" | "error" | null = null;
  columns: TableColumnSort[] = LIST_CONTRACT_COLUMNS;
  masterService = inject(MastersService);
  sharedService = inject(SharedDataService);
  contractName: string;
  statusMessage: string | null = null;
  statusType: "success" | "error" = "success";
  sharedService2 = inject(SharedDataService2);


  fb: FormBuilder = inject(FormBuilder);

  constructor(private route: Router) {}

  ngOnInit(): void {
    // Initialize the form with default values and validations
    this.maerskForm = this.fb.group(
      {
        search: [""],
        contractType: ["repair"],
        contractValidFrom: ["", Validators.required],
        contractValidTill: ["", Validators.required],
        recordsPerPage: [10],
      },
      { validators: this.dateTimeRangeValidator }
    );

    this.sharedService2.statusMessage$.subscribe((message) => {
      this.statusMessage = message;

      if (message) {
        // Auto-clear the message after 3 seconds
        setTimeout(() => {
          this.statusMessage = null;
          this.sharedService2.setStatusMessage(null); // Clear it from service too
        }, 3000);
      }
    });

    this.sharedService2.statusType$.subscribe((type) => {
      this.statusType = type;
    });

    this.sharedService2.refresh$.subscribe(() => {
      this.contractData$ = this.masterService.getRepairList();
    });
  }

  // Custom validator to ensure end date is after start date
  dateTimeRangeValidator(control: AbstractControl): ValidationErrors | null {
    const startDate = new Date(control.get("contractValidFrom")?.value);
    const endDate = new Date(control.get("contractValidTill")?.value);

    if (!isNaN(startDate.getTime()) && !isNaN(endDate.getTime())) {
      if (endDate <= startDate) {
        return { dateTimeRange: true };
      }
    }
    return null;
  }

  onSubmit(): void {
    if (this.maerskForm.invalid) {
      this.maerskForm.markAllAsTouched();
      return;
    }

    console.log("Form Submitted ✅");
    console.log(this.maerskForm.value);
  }

  editRow(index: number): void {
    this.editingIndex = index;
  }

  deleteRow(row: any): void {
    const confirmDelete = confirm(
      `Are you sure you want to delete ${row.contractCode}?`
    );
    if (confirmDelete) {
      //this.rows = this.rows.filter((r) => r !== row);
    }
  }

  getContractList(event: any) {
    const selectedValue = (event.target as HTMLSelectElement).value;
    let serviceCall$;

    if (selectedValue === "repair") {
      serviceCall$ = this.masterService.getRepairList();
      this.contractName = "Repair";
    } else if (selectedValue === "part") {
      serviceCall$ = this.masterService.getPartList();
      this.contractName = "Parts";
    } else if (selectedValue === "hour") {
      serviceCall$ = this.masterService.getHourList();
      this.contractName = "Hours";
    }

    if (serviceCall$) {
      serviceCall$.subscribe({
        next: (data) => {
          this.contractData$ = of(data);
          this.successMessage = `${this.contractName} Contract loaded successfully!`;
          this.messageType = "success";
        },
        error: (err) => {
          this.successMessage = "Failed to load contracts.";
          this.messageType = "error";
          console.error(err);
        },
      });
    }
  }

  getContract() {
    this.contractData$ = this.masterService.getContract();
  }

  contractType(contract: string) {
    this.route.navigate(["/masters/contract/" + contract]);
  }
}
