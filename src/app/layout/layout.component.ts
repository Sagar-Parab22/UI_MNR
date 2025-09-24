import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import {
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterModule,
} from "@angular/router";
import { NavItem, TabLink } from "./models/layout.interface";
import { environment } from "../../environment/environment";
import { MenuItem } from "../core/models/menu.model";
import { filter } from "rxjs/operators";
import { LogsService } from "../modules/logs/services/logs.service";
import { NavigationItem } from "./models/navigation.interface";

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.css",
})
export class LayoutComponent implements OnInit {
  currentRoute: string = "";
  currentRouteData: any = "";
  TitleName: any = "";
  isHidden: boolean = false;
  private hideTimeout: any;
  isDropdownOpen = false;
  profileDropdownVisible = false;
  siteDropdownVisible = false;
  mobileDropdownVisible = false;
  activeDropdown: string | null = null;
  siteList: any[] = [];
  selectedSite: string = "";
  username: string | null = "";
  showSidebar = false;
  activeMenu: string | null = null;

  navItems: NavItem[] = [
    { label: "Dashboard", route: "/dashboard", key: "dashboard" },
    { label: "Container", route: "/container", key: "container" },
    { label: "Masters", route: "/masters", key: "masters" },
    { label: "Spare Parts", route: "/spares", key: "spares" },
  ];

  dashboardTabs: TabLink[] = [
    { name: "Overview", link: "dashboard" },
    { name: "Analytics", link: "dashboard/analytics" },
  ];

  containerTabs: TabLink[] = [
    { name: "External Containers", link: "container" },
    { name: "Depot Containers", link: "container/depot" },
  ];

  spareTab: TabLink[] = [
    { name: "Spare Parts Inventory", link: "spares/inventory" },
    { name: "Inventory Debit & Credit", link: "spares/dac" },
    { name: "Inventory Mapping", link: "spares/mapping" },
  ];

  masterTab: TabLink[] = [
    { name: "Menu Code", link: "masters/menu-code" },
    { name: "Repair Material & Staff", link: "masters/repair-material" },
    { name: "Contract", link: "masters/contract" },
    { name: "EDI Configuration", link: "masters/edi-configuration" },
    { name: "GAS Tools", link: "masters/gas-tools" },
  ];

  activeSubTab: MenuItem | null = null;
  activeSubTabs: any = "";
  menuData: { Menus: MenuItem[] } = {} as any;
  topMenus: MenuItem[] = [];
  activeTopMenu: MenuItem | null = null;

  http = inject(HttpClient);
  elRef = inject(ElementRef);
  router = inject(Router);
  route = inject(ActivatedRoute);
  logsService = inject(LogsService);
  userDetails: any;
  Apptitle = signal<string>(environment.displayName);

  constructor() {
    this.userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentRoute = this.router.url;
      }
    });
  }

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.logsService
          .logNavigation(event.urlAfterRedirects, navigator.userAgent)
          .subscribe({
            next: () => console.log("Navigation log saved"),
            error: (err) => console.error("Navigation log failed", err),
          });
      });

    this.currentRoute = this.router.url;
    this.fetchMenu();
    this.setupRouteListener();
    this.getSite();

    this.hideTimeout = setTimeout(() => this.hideMasthead(), 3000);

    // Apptitle = signal<string>(environment.displayName);
    console.log(this.Apptitle());
  }

  onMouseLeave() {
    if (!this.isDropdownOpen && !this.profileDropdownVisible) {
      this.startMastheadHideShow();
    }
  }
  private startMastheadHideShow() {
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
    this.hideTimeout = setTimeout(() => {
      this.hideMasthead();
    }, 5000); // 5 seconds delay
  }

  private setupRouteListener() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.setMenuBasedOnRoute(event.urlAfterRedirects);

        // Defensive: explicitly hide sidebar for dashboard route so stale UI cannot appear
        const url = event.urlAfterRedirects || event.url;
        if (
          url === "/dashboard" ||
          url.startsWith("/dashboard/") ||
          url.endsWith("/dashboard")
        ) {
          // Force hide sidebar on dashboard
          this.activeTopMenu = null;
          this.activeSubTab = null;
          this.showSidebar = false;
          // Also remove persisted menu state that could cause rehydration of wrong sidebar
          localStorage.removeItem("activeMenuState");
          // Nothing else changed; we still persist other safe keys
        } else {
          // For non-dashboard routes ensure showSidebar reflects activeTopMenu
          this.showSidebar = !!this.activeTopMenu?.Items?.length;
        }
      });
  }

  private setMenuBasedOnRoute(url: string) {
    this.activeTopMenu = null;
    this.activeSubTab = null;

    for (const menu of this.topMenus) {
      if (menu.Items) {
        let deepestMatch: MenuItem | null = null;
        let deepestLength = 0;

        for (const item of menu.Items) {
          if (item.ComponentRoutes && url.includes(item.ComponentRoutes)) {
            if (item.ComponentRoutes.length > deepestLength) {
              deepestMatch = item;
              deepestLength = item.ComponentRoutes.length;
            }
          }
        }

        if (deepestMatch) {
          this.activeTopMenu = menu;
          this.activeSubTab = deepestMatch;
          break;
        }

        if (menu.ComponentRoutes && url.includes(menu.ComponentRoutes)) {
          this.activeTopMenu = menu;
          if (menu.Items.length) {
            this.activeSubTab = menu.Items[0];
            if (url.endsWith(menu.ComponentRoutes)) {
              this.router.navigate([menu.Items[0].ComponentRoutes]);
            }
          }
          break;
        }
      }
    }

    // Ensure persisted state corresponds to computed state
    this.storeMenuState();

    // Ensure UI immediately reflects computed state
    this.showSidebar = !!this.activeTopMenu?.Items?.length;
  }

  private storeMenuState() {
    localStorage.setItem(
      "activeMenuState",
      JSON.stringify({
        topMenu: this.activeTopMenu
          ? { Title: this.activeTopMenu.Title }
          : null,
        subTab: this.activeSubTab ? { Title: this.activeSubTab.Title } : null,
      })
    );
  }

  private restoreMenuState() {
    const storedState = localStorage.getItem("activeMenuState");
    if (storedState) {
      const state = JSON.parse(storedState);
      if (state.topMenu) {
        this.activeTopMenu =
          this.topMenus.find((m) => m.Title === state.topMenu.Title) || null;

        if (state.subTab && this.activeTopMenu?.Items) {
          this.activeSubTab =
            this.activeTopMenu.Items.find(
              (i) => i.Title === state.subTab.Title
            ) || null;
        }
      }
    }
  }

  fetchMenu() {
    this.menuData = JSON.parse(
      localStorage.getItem("Menus") || '{"Menus": []}'
    );
    this.topMenus = Array.isArray(this.menuData) ? this.menuData : [];

    if (this.topMenus.length > 0) {
      this.restoreMenuState();

      if (!this.activeTopMenu) {
        this.setMenuBasedOnRoute(this.router.url);
      }
    }

    this.showSidebar = !!this.activeTopMenu?.Items?.length;
  }

  selectTopMenu(menu: MenuItem) {
    this.activeTopMenu = menu;
    this.showSidebar = !!menu.Items?.length;

    if (menu.Items?.length) {
      this.activeSubTab = menu.Items[0];
      const currentRoute = this.router.url;
      if (
        !menu.Items.some((item) => currentRoute.includes(item.ComponentRoutes))
      ) {
        this.router.navigate([menu.Items[0].ComponentRoutes]);
      }
    } else if (menu.ComponentRoutes) {
      this.activeSubTab = null;
      this.router.navigate([menu.ComponentRoutes]);
    }

    this.storeMenuState();
  }

  setActiveSubTab(tab: MenuItem) {
    if (tab.ComponentRoutes) {
      this.router.navigate([tab.ComponentRoutes]).then(() => {
        this.activeSubTab = tab;
        this.storeMenuState();
      });
    }
  }

  showSidebarMenu() {
    this.showSidebar = !this.showSidebar;
  }

  get topLevelRoute(): string {
    const segments = this.router.url.split("/");
    return segments[1] || "";
  }

  toggleDropdown(dropdown: string, event: MouseEvent) {
    event.stopPropagation();
    if (this.activeDropdown === dropdown) {
      this.showMasthead();
      event.preventDefault();
      this.closeDropdowns();
      if (this.hideTimeout) {
        clearTimeout(this.hideTimeout);
      }
    } else {
      this.closeDropdowns();
      this.activeDropdown = dropdown;

      switch (dropdown) {
        case "profile":
          this.profileDropdownVisible = true;
          break;
        case "site":
          this.siteDropdownVisible = true;
          break;
        case "mobile":
          this.mobileDropdownVisible = true;
          break;
      }
    }
  }

  @HostListener("document:click", ["$event"])
  handleOutsideClick(event: MouseEvent) {
    if (!this.elRef.nativeElement.contains(event.target as Node)) {
      this.closeDropdowns();
    }
  }

  closeDropdowns() {
    this.profileDropdownVisible = false;
    this.siteDropdownVisible = false;
    this.mobileDropdownVisible = false;
    this.activeDropdown = null;
  }

  getSite() {}

  showMasthead() {
    this.isHidden = false;
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }
    // Remove the timeout reset from here - we'll handle it separately
  }

  // Hide masthead with proper conditions
  hideMasthead() {
    if (!this.isDropdownOpen && !this.profileDropdownVisible) {
      this.isHidden = true;
      if (this.hideTimeout) {
        clearTimeout(this.hideTimeout);
      }
    }
  }

  goHome() {
    // ---- SAFELY clear only UI/menu-related persisted keys ----
    const uiKeysToRemove = [
      "activeMenuState",
      "showSidebar",
      "uiState",
      // Add other UI keys here if you know them, e.g. 'sidebarState'
    ];
    uiKeysToRemove.forEach((k) => localStorage.removeItem(k));

    // Reset in-memory state immediately so UI updates before navigation
    this.activeTopMenu = null;
    this.activeSubTab = null;
    this.showSidebar = false;

    // Navigate to home. If environment.homeUrl looks like an internal route path, use router.
    try {
      const home = environment.homeUrl || "/dashboard";
      if (home.startsWith("/")) {
        this.router.navigate([home], { replaceUrl: true });
      } else {
        // fallback to full redirect for external urls
        window.location.href = home;
      }
    } catch (err) {
      // Fallback navigation in case router navigation fails
      window.location.href = environment.homeUrl || "/dashboard";
    }
  }

  logout() {
    // If you truly want to clear everything on logout, keep localStorage.clear()
    localStorage.clear();
    window.location.href = environment.logoutUrl;
  }
}
