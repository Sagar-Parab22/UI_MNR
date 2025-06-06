export interface MenuItem {
    ParentID: number | null;
    TypeID: number;
    MenuOrder: number;
    Link: string | null;
    Title: string;
    ComponentRoutes: string;
    Routes: string | null;
    IsParent: boolean;
    IsHiddenMenu: boolean;
    IsActive: boolean;
    Items?: MenuItem[];
  }