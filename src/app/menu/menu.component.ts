import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MenuItem, menuItemNav } from './menu.model';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css'
})


export class MenuComponent implements OnInit  {
  menuData: { Menus: MenuItem[] } = {} as any;
  topMenus: MenuItem[] = [];
  activeTopMenu: MenuItem | null = null;
  router = inject(Router);
  showSidebar = true;
activeSubTab: MenuItem | null = null;


  ngOnInit() {
    // simulate backend fetch
    this.fetchMenu();
  }

  fetchMenu() {
    // Replace this with real HTTP call
    const menuResponse = menuItemNav/* your backend JSON */;

    this.menuData = menuResponse;
    this.topMenus = this.menuData.Menus || [];
    this.activeTopMenu = this.topMenus.find(m => m.Items?.length) || this.topMenus[0];
  }

  selectTopMenu(menu: MenuItem) {
    this.activeTopMenu = menu;
    if (!menu.Items?.length && menu.ComponentRoutes) {
      this.router.navigate([menu.ComponentRoutes]);
    }
  }
  setActiveSubTab(tab: MenuItem) {
    this.activeSubTab = tab;
    if (tab.ComponentRoutes) {
      this.router.navigate([tab.ComponentRoutes]);
    }
  }
}
