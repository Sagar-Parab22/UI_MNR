import { CommonModule } from "@angular/common";
import { Component, inject, OnInit, OnDestroy } from "@angular/core";
import { SparesService } from "../../../services/spares.service";
import { Subject, takeUntil } from "rxjs";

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
  imports: [CommonModule],
  templateUrl: "./inventory-card.component.html",
  styleUrl: "./inventory-card.component.css",
})
export class InventoryCardComponent implements OnInit, OnDestroy {
  private readonly destroy$ = new Subject<void>();
  private readonly sparesService = inject(SparesService);

  spareParts: SparePart[] = [];
  isLoading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadSpareParts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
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
