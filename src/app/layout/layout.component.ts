import { CommonModule, } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [RouterModule, CommonModule,FormsModule],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  profileDropdownVisible = false;
  siteDropdownVisible = false;
  mobileDropdownVisible = false;
  activeDropdown: string | null = null;
  siteList: any[] = [];
  selectedSite: string = '';
  username: string | null = '';

  http = inject(HttpClient);

  constructor(private elRef: ElementRef, private router: Router) { }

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
