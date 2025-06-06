import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import {
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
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

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: "./layout.component.html",
  styleUrl: "./layout.component.css",
})
export class LayoutComponent implements OnInit {
  currentRoute: string = "";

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
    // { label: 'Reports', route: '/reports', key: 'reports' },
  ];

  dashboardTabs: TabLink[] = [
    { name: "Overview", link: "dashboard" },
    { name: "Analytics", link: "dashboard/analytics" },
  ];

  containerTabs: TabLink[] = [
    { name: "External Containers", link: "container" },
    { name: "Depot Containers", link: "container/depot" },
    // { name: "Pending Estimations", link: "container/pending-est" },
  ];

  spareTab: TabLink[] = [
    {
      name: "Spare Parts Inventory",
      link: "spares/inventory",
    },
    {
      name: "Inventory Debit & Credit",
      link: "spares/dac",
    },
    { name: "Inventory Mapping", link: "spares/mapping" },
    // { name: "CERFA Certificate", link: "spares/cerfa" },
  ];

  masterTab: TabLink[] = [
    { name: "Menu Code", link: "masters/menu-code" },
    { name: "Repair Material & Staff", link: "masters/repair-material" },
    { name: "Contract", link: "masters/contract" },
    { name: "EDI Configuration", link: "masters/edi-configuration" },
    { name: "GAS Tools", link: "masters/gas-tools" },
  ];

  activeSubTab: any = "";
  activeSubTabs: any = "";

  http = inject(HttpClient);
  elRef = inject(ElementRef);
  router = inject(Router);
  route = inject(ActivatedRoute);
  userDetails: any ;
  constructor() {
    // this.router.events.subscribe(event => {
    //   this.currentRoute = this.router.url;
    //   if (event instanceof NavigationEnd) {
    //     this.showSidebar = false;
    //     this.activeMenu = null;
    //   }
    // });
    this.userDetails = JSON.parse(localStorage.getItem("UserDetails") || "{}");
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // this.currentRoute = event.urlAfterRedirects;
        this.currentRoute = this.router.url;
      }
    });
  }

  ngOnInit(): void {
    this.showSidebar = true;
    this.activeMenu = this.topLevelRoute;

    this.getSite();
    this.username = sessionStorage.getItem("username");
    this.setDefaultSubTab(this.activeMenu);
    // this.setActiveSubTab(this.activeSubTab.tab)
  }

  setActiveSubTab(tab: TabLink): void {
    this.activeSubTab = tab.name;
    this.activeSubTabs = tab;
    this.router.navigate([tab.link], { relativeTo: this.route });
    //this.router.navigateByUrl()
    // Optionally load data or navigate here
  }

  // toggleSidebar(menu?: string) {
  //   //
  //   if (menu) {
  //     this.activeMenu = menu;
  //     this.showSidebar = true;
  //     this.setDefaultSubTab(menu);
  //   } else {
  //     this.showSidebar = !this.showSidebar;
  //   }
  // }
  // setDefaultSubTab(menu: string) {
  //   const segments = this.router.url.split("/");
  //   // return segments[1] || "";1
  //   switch (menu) {
  //     case "dashboard":
  //       this.activeSubTab = this.dashboardTabs?.[0].name;
  //       break;
  //     case "container":
  //       this.activeSubTab = this.containerTabs?.[0].name;
  //       break;
  //     case "masters":
  //       this.activeSubTab = this.masterTab?.[0].name;
  //       break;
  //     case "spares":
  //       this.activeSubTab = this.spareTab?.[0].name;
  //       break;
  //     // add others as needed
  //   }
  // }
  setDefaultSubTab(menu: string) {
    const cleanedUrl = this.router.url.replace(/^\/+/, "");

    const getMatchingTabName = (
      tabs: { name: string; link: string }[] | undefined
    ) => {
      if (!tabs) return "";
      const match = tabs.find((tab) => tab.link === cleanedUrl);
      return match?.name || tabs[0]?.name || "";
    };

    switch (menu) {
      case "dashboard":
        this.activeSubTab = getMatchingTabName(this.dashboardTabs);
        break;
      case "container":
        this.activeSubTab = getMatchingTabName(this.containerTabs);
        break;
      case "masters":
        this.activeSubTab = getMatchingTabName(this.masterTab);
        break;
      case "spares":
        this.activeSubTab = getMatchingTabName(this.spareTab);
        break;
      // add other cases as needed
    }
  }
  navigateWithSidebar(route: string, menu: string) {
    //
    if (this.currentRoute !== route) {
      this.router.navigate([route], { relativeTo: this.route }).then(() => {
        this.activeMenu = menu; // set the sidebar section
        this.showSidebar = true; // show sidebar
      });
    } else {
      // Already on same route, just show the sidebar again
      this.activeMenu = menu;
      this.showSidebar = true;
    }
    //   }
    this.setDefaultSubTab(menu);
  }

  get activeTabList() {
    switch (this.activeMenu) {
      case "dashboard":
        return this.dashboardTabs;
      case "container":
        return this.containerTabs;
      case "masters":
        return this.masterTab;
      case "spares":
        return this.spareTab;
      default:
        return [];
    }
  }

  get topLevelRoute(): string {
    const segments = this.router.url.split("/");
    return segments[1] || "";
  }

  showSidebarMenu() {
    this.activeMenu = this.topLevelRoute;
    this.showSidebar = !this.showSidebar;
    //this.showSidebar = true;
    // if(this.showSidebar){
    //   this.showSidebar = !this.showSidebar
    // }

    // if(!this.showSidebar){
    //   this.showSidebar =!this.showSidebar
    // }
  }

  toggleDropdown(dropdown: string, event: MouseEvent) {
    event.stopPropagation(); // Stop event from bubbling to document click
    if (this.activeDropdown === dropdown) {
      event.preventDefault(); // Prevent default behavior if needed
      this.closeDropdowns();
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
    // Close dropdowns only if clicking outside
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

  getSite() {
    // this.http.get("http://127.0.0.1:8000/DepotOperations/").subscribe((res: any) => {
    //   this.siteList = res;
    // });
  }

  logout() {
    localStorage.clear();
    // this.router.navigate(['/login']);
    window.location.href = environment.logoutUrl;
    //   this.http.post('http://127.0.0.1:8000/logout/', {}).subscribe({
    //     next: (response) => {
    //       console.log('Logout successful', response);
    //       this.router.navigate(['/login']);
    //     },
    //     error: (error) => {
    //       console.error('Logout failed', error);
    //     }
    //   });
  }
}
