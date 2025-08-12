import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, OnDestroy } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { SparesService } from "../../../services/spares.service";
import { Subject, takeUntil, debounceTime, distinctUntilChanged } from "rxjs";

interface SparePart {
  PartNo: string;
  PartDescription: string;
  CedexCode: string;
  IsRefrigerant: boolean;
  OpeningQuantity: number;
  StockInQuantity: number;
  ReservedQuantity: number;
  IssuanceQuantity: number;
  ConsumedQuantity: number;
}

@Component({
  selector: "app-inventory-card",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./inventory-card.component.html",
  styleUrl: "./inventory-card.component.css",
})
export class InventoryCardComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private readonly sparesService = inject(SparesService);

  spareParts: SparePart[] = [];
  filteredSpareParts: SparePart[] = [];
  isLoading = false;
  error: string | null = null;
  searchControl = new FormControl('');

  ngOnInit(): void {
    this.loadSpareParts();
    this.setupSearch();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(300),
        distinctUntilChanged()
      )
      .subscribe(searchTerm => {
        this.filterSpareParts(searchTerm || '');
      });
  }

  private filterSpareParts(searchTerm: string): void {
    if (!searchTerm.trim()) {
      this.filteredSpareParts = [...this.spareParts];
      return;
    }

    const term = searchTerm.toLowerCase().trim();
    this.filteredSpareParts = this.spareParts.filter(item =>
      item.PartNo.toLowerCase().includes(term) ||
      item.PartDescription.toLowerCase().includes(term) ||
      item.CedexCode.toLowerCase().includes(term)
    );
  }

  private loadSpareParts(): void {
    this.isLoading = true;
    this.error = null;

    this.sparesService
      .getSpareParts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.spareParts = response;
          this.filteredSpareParts = [...this.spareParts];
          this.isLoading = false;
        },
        error: (error) => {
          this.error = "Failed to load spare parts. Please try again later.";
          this.isLoading = false;
          console.error("Error loading spare parts:", error);
        },
      });
  }

  refreshData(): void {
    this.loadSpareParts();
  }
}
