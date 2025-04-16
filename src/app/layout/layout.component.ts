import { CommonModule, } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  currentRoute: string = '';

  profileDropdownVisible = false;
  siteDropdownVisible = false;
  mobileDropdownVisible = false;
  activeDropdown: string | null = null;
  siteList: any[] = [];
  selectedSite: string = '';
  username: string | null = '';
  showSidebar = false;
  activeMenu: string | null = null;
  containerTabs = [
    { name: 'External Containers', link: '/external-containers' },
    { name: 'Depot Containers', link: '/depot-containers' },
    { name: 'Pending Estimations', link: '/pending-estimations' }
  ];

  spareTab = [
    {
      name: 'Spare Parts Inventory',
      link: 'spares/inventory'
    },
    {
      name: 'Inventory Debit & Credit',
      link: 'spares/dac'
    },
    { name: 'Inventory Mapping', link: 'spares/mapping' },
    { name: 'CERFA Certificate', link: 'spares/cerfa' },
  ];

  masterTab = [
   {name:'Menu Code', link:'masters/menu-code'},
   {name:'Repair Material & Staff', link:'masters/repair-material'},
   {name:'Contract', link:'masters/contract'},
   {name:'EDI Configuration', link:'masters/edi-configuration'},
   {name:'GAS Tools', link:'masters/gas-tools'}, 
  ]

  activeSubTab = this.containerTabs[0];

  http = inject(HttpClient);

  constructor(private elRef: ElementRef, private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(event => {
      this.currentRoute = this.router.url;
      if (event instanceof NavigationEnd) {
        this.showSidebar = false;
        this.activeMenu = null;
      }
    });
  }
  setActiveSubTab(tab: { name: string, link: string }): void {

    console.log('this.route', this.route.snapshot.url)

    this.activeSubTab = tab;
    this.router.navigate([tab.link], { relativeTo: this.route });
    //this.router.navigateByUrl()
    // Optionally load data or navigate here
  }

  toggleSidebar(menu: string): void {
    if (this.activeMenu === menu && this.showSidebar) {
      // Same menu clicked → toggle off
      this.showSidebar = false;
      this.activeMenu = null;
    } else {
      // Open new sidebar
      this.activeMenu = menu;
      this.showSidebar = true;
    }
  }

  ngOnInit(): void {
    this.getSite();
    this.username = sessionStorage.getItem('username')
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
        case 'profile':
          this.profileDropdownVisible = true;
          break;
        case 'site':
          this.siteDropdownVisible = true;
          break;
        case 'mobile':
          this.mobileDropdownVisible = true;
          break;
      }
    }
  }

  @HostListener('document:click', ['$event'])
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
    this.http.get("http://127.0.0.1:8000/DepotOperations/").subscribe((res: any) => {
      this.siteList = res;
    });
  }

  logout() {
    this.http.post('http://127.0.0.1:8000/logout/', {}).subscribe({
      next: (response) => {
        console.log('Logout successful', response);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        console.error('Logout failed', error);
      }
    });
  }

}
