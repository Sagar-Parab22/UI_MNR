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
import { MenuItem } from "../core/models/menu.model";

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

  activeSubTab: MenuItem | null = null;
  activeSubTabs: any = "";
  menuData: { Menus: MenuItem[] } = {} as any;
  topMenus: MenuItem[] = [];
  activeTopMenu: MenuItem | null = null;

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
    this.currentRoute = this.router.url;
    this.showSidebar = true;
    this.activeMenu = this.topLevelRoute;

    this.getSite();
    this.setDefaultSubTab(this.activeMenu);
    this.fetchMenu();
  }

  isReportsMenu(): boolean {
    return this.activeTopMenu?.Title === 'Reports';
  }

  //dynamic menu
  fetchMenu() {
    debugger
    this.menuData = JSON.parse(localStorage.getItem('Menus') || '{"Menus": []}');;
    this.topMenus = Array.isArray( this.menuData) ?  this.menuData : [];
    this.activeTopMenu = this.topMenus.find(m => m.Items?.length) || this.topMenus[0];


    this.topMenus.forEach(menu => {
      if(menu.Items?.length){
        menu.Items.forEach(item => {
          item.ComponentRoutes;
       
          this.currentRouteData = item.ComponentRoutes;
        });
      }
    });


    let test = this.currentRouteData === this.router.url;
    this.findRouteData(this.topMenus, this.router.url);

  }


  findRouteData(menu: any[], currentUrl: string): any {
    for (let parent of menu) {
      if (parent.ComponentRoutes === currentUrl) {
        this.TitleName = parent.Title;
        this.activeTopMenu = parent.Items;
      }
  
      const child = parent.Items?.find((item: any) => item.ComponentRoutes === currentUrl);
      if (child) {
        this.TitleName = child.Title;
        this.activeTopMenu = child;
      }
    }
    return null;
  }
  
  // dynamic menu
  selectTopMenu(menu: MenuItem) {
    this.activeTopMenu = menu;
    const isReports = this.isReportsMenu();
    
    // Hide sidebar for Reports
    this.showSidebar = !isReports && !!menu.Items?.length;
  
    if (isReports) {
      this.activeSubTab = null;
      if (menu.ComponentRoutes) {
        this.router.navigate([menu.ComponentRoutes]);
      }
    } else if (menu.Items?.length) {
      // For non-Reports with sub-items
      this.activeSubTab = menu.Items[0];
      this.router.navigate([menu.Items[0].ComponentRoutes]);
    } else if (menu.ComponentRoutes) {
      // For menus without sub-items
      this.activeSubTab = null;
      this.router.navigate([menu.ComponentRoutes]);
    }
  }

  // dynamic menu
  setActiveSubTab(tab: MenuItem) {
    this.activeSubTab = tab;
    if (tab.ComponentRoutes) {
      this.router.navigate([tab.ComponentRoutes]);
    }
  }

 
  setDefaultSubTab(menu: string) {
    const cleanedUrl = this.router.url.replace(/^\/+/, "");

    const getMatchingTabName = (
      tabs: { name: string; link: string }[] | undefined
    ) => {
      if (!tabs) return "";
      const match = tabs.find((tab) => tab.link === cleanedUrl);
      return match?.name || tabs[0]?.name || "";
    };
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

  // get activeTabList() {
  //   switch (this.activeMenu) {
  //     case "dashboard":
  //       return this.dashboardTabs;
  //     case "container":
  //       return this.containerTabs;
  //     case "masters":
  //       return this.masterTab;
  //     case "spares":
  //       return this.spareTab;
  //     default:
  //       return [];
  //   }
  // }

  get topLevelRoute(): string {
    const segments = this.router.url.split("/");
    return segments[1] || "";
  }

  showSidebarMenu() {
    if (!this.isReportsMenu()) {
      this.showSidebar = !this.showSidebar;
    }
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
    // localStorage.clear();
    // this.router.navigate(['/login']);
    window.location.href = environment.logoutUrl;
  
  }
}
