import { Component } from '@angular/core';
import { ListComponentComponent } from './component-code/list-component/list-component.component';
import { AddComponentComponent } from './component-code/add-component/add-component.component';
import { LocationCodeComponent } from './location-code/location-code.component';
import { CommonModule } from '@angular/common';
import { ComponentCodeComponent } from './component-code/component-code.component';
import { CountryCodeComponent } from './country-code/country-code.component';
import { CityCodeComponent } from './city-code/city-code.component';
import { CurrencyCodeComponent } from './currency-code/currency-code.component';
import { ExchangeRateComponent } from './exchange-rate/exchange-rate.component';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu-code',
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
  templateUrl: './menu-code.component.html',
  styleUrl: './menu-code.component.css',
})
export class MenuCodeComponent {
  tabs = [
    { label: 'Component Code' },
    { label: 'Location Code', route: '/masters/location' },
    { label: 'Country Code' },
    { label: 'City Code' },
    { label: 'Currency Code' },
    { label: 'Exchange Code' },
  ];

  activeTab = 0;

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    // Set active tab based on current route and query parameters
    this.setActiveTabFromRoute();
    this.setActiveTabFromQueryParams();
  }

  setActiveTabFromRoute(): void {
    const currentPath = this.router.url;
    const tabIndex = this.tabs.findIndex(tab => 
      currentPath.includes(tab.route?.split('/').pop() || '')
    );
    if (tabIndex !== -1) {
      this.activeTab = tabIndex;
    }
  }

  setActiveTabFromQueryParams(): void {
    this.route.queryParams.subscribe(params => {
      if (params['activeTab'] !== undefined) {
        const tabIndex = parseInt(params['activeTab']);
        if (tabIndex >= 0 && tabIndex < this.tabs.length) {
          this.activeTab = tabIndex;
        }
      }
    });
  }

  onTabClick(index: number): void {
    this.activeTab = index;
    const selectedTab = this.tabs[index];
    
    // Navigate to the appropriate route
    if (selectedTab.route && index === 1) {
      this.router.navigate([selectedTab.route], { queryParams: { activeTab: index } });
    }else{
      this.router.navigate([selectedTab.route]);
    }
  }

  // Method to navigate to specific tab from other components
  navigateToTab(tabIndex: number): void {
    this.activeTab = tabIndex;
    const selectedTab = this.tabs[tabIndex];
    if (selectedTab.route) {
      this.router.navigate([selectedTab.route]);
    }
  }
}
