import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { SparesService } from '../../../services/spares.service';
import { switchMap, takeUntil, tap } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { SharedDataService } from '../../../../../shared/service/shared-data.service';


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
  selector: 'app-new-mapping',
  standalone: true,
  imports: [NzIconModule, CommonModule, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './new-mapping.component.html',
  styleUrl: './new-mapping.component.css',
})
export class NewMappingComponent implements OnInit {
  showForm: boolean = true;
  mappingForm!: FormGroup;
  SparesService = inject(SparesService);
  sharedService = inject(SharedDataService);

  siteList: Site[] = [];
  operatorList: Operator[] = [];
  partCodeList: PartCode[] = [];
  inventoryList: Inventory[] = [];
  selectedInventoryId: number | null = null;
  ID: number;

  tableData: any[] ; 
  private destroy$ = new Subject<void>();
  constructor(private fb: FormBuilder, private router:Router) { }

  ngOnInit(): void {
    this.initForm();
    // this.setupFormListeners();
    this.getSiteList();
    this.getOperatorList();
    this.getpartcodeList();
    this.getInventory();
    this.getStockDetails();
    this.getPartNoDetails();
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
        console.error('Error fetching site list:', error);
      }
    });
  }

  getOperatorList(): void {
    this.SparesService.getOperatorList().subscribe({
      next: (data: Operator[]) => {
        this.operatorList = data;
      },
      error: (error) => {
        console.error('Error fetching operator list:', error);
      }
    });
  }

  getpartcodeList(): void {
    this.SparesService.getPartCodeList().subscribe({
      next: (data: PartCode[]) => {
        this.partCodeList = data;
      },
      error: (error) => {
        console.error('Error fetching operator list:', error);
      }
    });
    
  }

  getPartNoDetails(): void {
    this.mappingForm.get('PartNo')!.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((PartNo: any) => {
        if (PartNo && PartNo.trim() !== '') {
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
              console.error('Error fetching inventory list:', err);
            }
          });
        } else {
          // this.partCodeList = [];
        }
      });
      
  }
  
  getInventory(): void {
    this.SparesService.getInventory().subscribe({
      next: (data: Inventory[]) => {
        this.inventoryList = data;
      },
      error: (err) => {
        console.error('Error fetching inventory list:', err);
      }
    });
  }  

 getStockDetails(): void {
    this.mappingForm.get('StockId')!.valueChanges
      .pipe(takeUntil(this.destroy$))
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
                console.error('Error fetching stock data:', err);
              }
            });
        } else {
          this.tableData = [];
        }
      });
  }
  
  get isPanelOpen(): boolean {
    return this.showForm;
  }

  private initForm(): void {
    this.mappingForm = this.fb.group({
      ID: 0,
      SiteId: ['', Validators.required],
      OperatorId: ['', Validators.required],
      PartNo: ['', Validators.required],
      Name: [''],
      SellingPrice: [],
      Currency: [''],
      StockId: ['', Validators.required]
    });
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

  onSubmit(): void {
    this.SparesService.updateInventoryMapping(this.mappingForm.value).subscribe({
      next: (data: any) => {
        this.tableData = data[0];
        this.mappingForm.patchValue(data[0]);
  
        // ✅ Success message handling
        if (data?.messages && data.messages.length > 0) {
          const message = data.messages[0];
          if (message.description) {
            this.sharedService.setSuccessMessage(message.description);
          }
        } else {
          // Fallback message if no messages array returned
          this.sharedService.setSuccessMessage('Inventory mapping updated successfully.');
        }
  
        this.sharedService.triggerRefresh();
        console.log('Mapping updated:', this.tableData);
        this.router.navigate(['spares/mapping']);
      },
      error: (error) => {
        console.error('Error updating mapping:', error);
      },
    });
  }
  

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  resetForm(): void {
    this.mappingForm.reset({
      SiteId: '',
      OperatorId: '',
      partCode: '',
      partDescription: '',
      partPrice: 0,
      partCurrency: '',
      inventaire: ''
    });
  }
}
