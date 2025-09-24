import { Component, OnDestroy, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, ActivatedRoute } from "@angular/router";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { LocationCodeComponent } from "./location-code/location-code.component";
import { ComponentCodeComponent } from "./component-code/component-code.component";
import { CountryCodeComponent } from "./country-code/country-code.component";
import { CityCodeComponent } from "./city-code/city-code.component";
import { CurrencyCodeComponent } from "./currency-code/currency-code.component";
import { ExchangeRateComponent } from "./exchange-rate/exchange-rate.component";

@Component({
  selector: "app-menu-code",
  standalone: true,
  imports: [
    CommonModule,
    LocationCodeComponent,
    ComponentCodeComponent,
    CountryCodeComponent,
    CityCodeComponent,
    CurrencyCodeComponent,
    ExchangeRateComponent,
  ],
  templateUrl: "./menu-code.component.html",
  styleUrl: "./menu-code.component.css",
})
export class MenuCodeComponent implements OnInit, OnDestroy {
  // No child routes here — tabs are purely UI state
  tabs = [
    { label: "Component Code" },
    { label: "Location Code" },
    { label: "Country Code" },
    { label: "City Code" },
    { label: "Currency Code" },
    { label: "Exchange Code" },
  ];

  activeTab = 0;

  private destroy$ = new Subject<void>();

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    // If activeTab is provided as query param, use it
    this.route.queryParams.pipe(takeUntil(this.destroy$)).subscribe((q) => {
      const val = q["activeTab"];
      if (val !== undefined && val !== null) {
        const idx = Number(val);
        if (!isNaN(idx) && idx >= 0 && idx < this.tabs.length) {
          this.activeTab = idx;
          return;
        }
      }
      // if no valid query param, keep default 0
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onTabClick(index: number): void {
    if (index < 0 || index >= this.tabs.length) return;
    this.activeTab = index;

    // Persist active tab in query params so the user can bookmark/share it.
    // We navigate only to the same route (no child route navigation).
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { activeTab: index },
      queryParamsHandling: "merge",
      replaceUrl: false,
    });
  }

  // Optional helper for programmatic navigation from other components
  navigateToTab(tabIndex: number): void {
    this.onTabClick(tabIndex);
  }
}
