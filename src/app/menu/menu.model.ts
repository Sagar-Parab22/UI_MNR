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

  export const menuItemNav ={
    "Menus": [
    {
      "ParentID": null,
      "TypeID": 1,
      "MenuOrder": 1.0000,
      "Link": null,
      "Title": "Dashboard",
      "ComponentRoutes": "/dashboard",
      "Routes": null,
      "IsParent": false,
      "IsHiddenMenu": false,
      "IsActive": true
    },
    {
      "ParentID": null,
      "TypeID": 1,
      "MenuOrder": 2.0000,
      "Link": null,
      "Title": "Container",
      "ComponentRoutes": "/container",
      "Routes": null,
      "IsParent": false,
      "IsHiddenMenu": false,
      "IsActive": true,
      "Items": [
        {
          "ParentID": 2062,
          "TypeID": 1,
          "MenuOrder": 2.1000,
          "Link": null,
          "Title": "External Containers",
          "ComponentRoutes": "/container",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2062,
          "TypeID": 1,
          "MenuOrder": 2.2000,
          "Link": null,
          "Title": "Depot Containers",
          "ComponentRoutes": "/container/depot",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2062,
          "TypeID": 1,
          "MenuOrder": 2.3000,
          "Link": null,
          "Title": "Pending Estimations",
          "ComponentRoutes": "/container/pending-est",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        }
      ]
    },
    {
      "ParentID": null,
      "TypeID": 1,
      "MenuOrder": 3.0000,
      "Link": null,
      "Title": "Masters",
      "ComponentRoutes": "/masters",
      "Routes": null,
      "IsParent": false,
      "IsHiddenMenu": false,
      "IsActive": true,
      "Items": [
        {
          "ParentID": 2066,
          "TypeID": 1,
          "MenuOrder": 3.1000,
          "Link": null,
          "Title": "Menu Code",
          "ComponentRoutes": "/masters/menu-code",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2066,
          "TypeID": 1,
          "MenuOrder": 3.2000,
          "Link": null,
          "Title": "Repair Material & Staff",
          "ComponentRoutes": "/masters/repair-material",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2066,
          "TypeID": 1,
          "MenuOrder": 3.3000,
          "Link": null,
          "Title": "Contract",
          "ComponentRoutes": "/masters/contract",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2066,
          "TypeID": 1,
          "MenuOrder": 3.4000,
          "Link": null,
          "Title": "EDI Configuration",
          "ComponentRoutes": "/masters/edi-configuration",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        },
        {
          "ParentID": 2066,
          "TypeID": 1,
          "MenuOrder": 3.5000,
          "Link": null,
          "Title": "GAS Tools",
          "ComponentRoutes": "/masters/gas-tools",
          "Routes": null,
          "IsParent": false,
          "IsHiddenMenu": false,
          "IsActive": true
        }
      ]
    },
    {
      "ParentID": null,
      "TypeID": 1,
      "MenuOrder": 4.0000,
      "Link": null,
      "Title": "Spare Parts",
      "ComponentRoutes": "/spares",
      "Routes": null,
      "IsParent": false,
      "IsHiddenMenu": false,
      "IsActive": true
    },
    {
      "ParentID": null,
      "TypeID": 1,
      "MenuOrder": 5.0000,
      "Link": null,
      "Title": "Reports",
      "ComponentRoutes": "/reports",
      "Routes": null,
      "IsParent": false,
      "IsHiddenMenu": false,
      "IsActive": true
    }
  ]
  }