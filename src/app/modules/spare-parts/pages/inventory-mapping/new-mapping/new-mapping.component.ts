import { CommonModule } from "@angular/common";
import { Component, inject, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { NzIconModule } from "ng-zorro-antd/icon";
import { SparesService } from "../../../services/spares.service";
import { switchMap, takeUntil, tap } from "rxjs/operators";
import { Subject } from "rxjs";
import {
  ActivatedRoute,
  Router,
  RouterLink,
  RouterModule,
} from "@angular/router";
import { SharedDataService } from "../../../../../shared/service/shared-data.service";
import { getAuditFields } from "../../../../../shared/utils/form.utils";
import { SearchableDropdownComponent } from "../../../../../shared/components/searchable-dropdown/searchable-dropdown.component";

interface PartData {
  partCode: string;
  cedexCode: string;
  vendor: string;
  buyingPrice: number;
  closingQuality: number;
  currency: string;
}

interface Site {
  disabled: boolean;
  group: string | null;
  selected: boolean;
  text: string;
  value: string;
}

interface Operator {
  disabled: boolean;
  group: string | null;
  selected: boolean;
  text: string;
  value: string;
}

interface PartCode {
  code: string;
  Name: string;
  SellingPrice: number;
  Currency: string;
}

interface Inventory {
  stockName: string;
  id: string;
}

@Component({
  selector: "app-new-mapping",
  standalone: true,
  imports: [
    NzIconModule,
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    RouterModule,
    SearchableDropdownComponent,
  ],
  templateUrl: "./new-mapping.component.html",
  styleUrl: "./new-mapping.component.css",
})
export class NewMappingComponent implements OnInit {
  showForm: boolean = true;
  mappingForm!: FormGroup;
  SparesService = inject(SparesService);
  sharedService = inject(SharedDataService);
  isSubmitting: boolean = false;
  siteList: Site[] = [];
  operatorList: Operator[] = [];
  partCodeList: PartCode[] = [];
  inventoryList: Inventory[] = [];
  operationType: string;

  selectedInventoryId: number | null = null;
  ID: number;
  originalMappingData: any;
  tableData: any[];
  private destroy$ = new Subject<void>();
  route = inject(ActivatedRoute);

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.initForm();
    // this.setupFormListeners();
    this.getSiteList();
    this.getOperatorList();
    // this.getpartcodeList();
    this.getInventory();
    this.getStockDetails();
    this.getPartNoDetails();

    this.route.queryParams.subscribe((params: { id?: string }) => {
      const id = params["id"];
      if (id) {
        this.ID = +id;
        this.operationType = "Edit";
        this.SparesService.getNewInventoryMappingList(this.ID).subscribe({
          next: (data: any[]) => {
            if (data && data.length > 0) {
              this.originalMappingData = data[0];
              this.mappingForm.patchValue({
                PartNo: data[0].Code,
              });
              this.mappingForm.patchValue(this.originalMappingData);
              this.getStockTable(this.originalMappingData.StockID);
            }
          },
          error: (err) => {
            console.error("Error fetching mapping for edit:", err);
          },
        });
      } else {
        this.operationType = "Add";
      }
    });
  }

  private initForm(): void {
    const isEditMode = this.route.snapshot.params["id"] ? true : false;
    this.mappingForm = this.fb.group({
      ID: 0,
      SiteID: ["", Validators.required],
      OperatorID: ["", Validators.required],
      PartNo: ["", Validators.required],
      SiteName: [""],
      Name: [""],
      SellingPrice: [""],
      Currency: [""],
      StockID: ["", Validators.required],
      ...getAuditFields(this.fb, isEditMode ? "edit" : "create").controls,
    });
  }

  getStockTable(StockID: any): void {
    this.SparesService.getStock(StockID).subscribe({
      next: (StockID) => {
        this.tableData = StockID;
      },
      error: (err) => {
        console.error("Error loading stock table for edit:", err);
      },
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  getSiteList(): void {
    this.SparesService.getSiteList().subscribe({
      next: (data: Site[]) => {
        this.siteList = data;
      },
      error: (error) => {
        console.error("Error fetching site list:", error);
      },
    });
  }

  getOperatorList(): void {
    this.SparesService.getOperatorList().subscribe({
      next: (data: Operator[]) => {
        this.operatorList = data;
      },
      error: (error) => {
        console.error("Error fetching operator list:", error);
      },
    });
  }

  getpartcodeList(): void {
    this.SparesService.getPartCodeList(this.mappingForm.get("OperatorID")?.value).subscribe({
      next: (data: PartCode[]) => {
        this.partCodeList = data;
      },
      error: (error) => {
        console.error("Error fetching operator list:", error);
      },
    });
  }

  getPartNoDetails(): void {
    this.mappingForm
      .get("PartNo")!
      .valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((PartNo: any) => {
        if (PartNo && PartNo.trim() !== "") {
          this.SparesService.getPartNoDetails(PartNo).subscribe({
            next: (data: PartCode[]) => {
              // this.partCodeList = data;
              this.mappingForm.patchValue({
                code: data[0].code,
                Name: data[0].Name,
                SellingPrice: data[0].SellingPrice,
                Currency: data[0].Currency,
              });
            },
            error: (err) => {
              console.error("Error fetching inventory list:", err);
            },
          });
        } else {
          // this.partCodeList = [];
        }
      });
  }

  getOperatorDetails(event: any): void {
    const operatorId = event.target.value;
    const operator = this.operatorList.find(op => op.value === operatorId);
    this.getpartcodeList();
  }

  getInventory(): void {
    this.SparesService.getInventory().subscribe({
      next: (data: Inventory[]) => {
        this.inventoryList = data;
      },
      error: (err) => {
        console.error("Error fetching inventory list:", err);
      },
    });
  }

  getStockDetails(): void {
    this.mappingForm
      .get("StockID")!
      .valueChanges.pipe(takeUntil(this.destroy$))
      .subscribe((selectedInventoryId: any) => {
        const StockId = parseInt(selectedInventoryId, 10);

        if (StockId) {
          this.selectedInventoryId = StockId;

          this.SparesService.getStock(StockId)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: (stock) => {
                this.tableData = stock;
                this.getInventory();
              },
              error: (err) => {
                console.error("Error fetching stock data:", err);
              },
            });
        } else {
          this.tableData = [];
        }
      });
  }

  get isPanelOpen(): boolean {
    return this.showForm;
  }

  // private setupFormListeners(): void {
  //   this.mappingForm.get('partCode')?.valueChanges.subscribe(code => {
  //     const selectedPart = this.partCodeList.find(part => part.code === code);
  //     if (selectedPart) {
  //       this.mappingForm.patchValue({
  //         partDescription: selectedPart.description,
  //         partPrice: selectedPart.price,
  //         partCurrency: selectedPart.currency
  //       });
  //     }
  //   });
  // }

  // onSubmit(): void {
  //   this.SparesService.addInventoryMapping(this.mappingForm.value).subscribe({
  //     next: (data: any) => {
  //       this.tableData = data[0];
  //       this.mappingForm.patchValue(data[0]);

  //       // ✅ Success message handling
  //       if (data?.messages && data.messages.length > 0) {
  //         const message = data.messages[0];
  //         if (message.description) {
  //           this.sharedService.setSuccessMessage(message.description);
  //         }
  //       } else {
  //         // Fallback message if no messages array returned
  //         this.sharedService.setSuccessMessage('Inventory mapping updated successfully.');
  //       }

  //       this.sharedService.triggerRefresh();
  //       this.router.navigate(['spares/mapping']);
  //     },
  //     error: (error) => {
  //       console.error('Error updating mapping:', error);
  //     },
  //   });
  // }

  onSubmit(): void {
    const currentData = this.mappingForm.value;
    this.isSubmitting = true;

    if (this.operationType === "Edit") {
      // If unchanged, don't call API
      const isUnchanged = this.deepEqual(this.originalMappingData, currentData);
      if (isUnchanged) {
        this.sharedService.setSuccessMessage(
          "No changes detected. Nothing to update."
        );
        return;
      }
    }
    // Proceed with add or update
    this.SparesService.addInventoryMapping(currentData).subscribe({
      next: (data: any) => {
        this.tableData = data[0];
        this.mappingForm.patchValue(data[0]);

        if (data?.messages?.length) {
          this.sharedService.setSuccessMessage(
            data.messages[0]?.description || "Saved."
          );
        } else {
          this.sharedService.setSuccessMessage(
            "Inventory mapping saved successfully."
          );
        }
        this.isSubmitting = false;
        this.sharedService.triggerRefresh();
        this.router.navigate(["spares/mapping"]);
      },
      error: (error) => {
        this.isSubmitting = false;
        console.error("Error saving mapping:", error);
      },
    });
  }

  deepEqual(obj1: any, obj2: any): boolean {
    return JSON.stringify(obj1) === JSON.stringify(obj2);
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach((control) => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  onCancel(): void {
    this.router.navigate(["spares/mapping"]);
  }

  onReset(): void {
    this.mappingForm.reset({
      SiteId: "",
      OperatorId: "",
      partCode: "",
      partDescription: "",
      partPrice: 0,
      partCurrency: "",
      inventaire: "",
    });
  }
}
