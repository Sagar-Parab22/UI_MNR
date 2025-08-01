import { Routes } from "@angular/router";
import { LoginComponent } from "./authentication/login/login.component";
//import { ForgotpasswordComponent } from './authentication/forgotpassword/forgotpassword.component';
import { provideHttpClient } from "@angular/common/http";
import { LayoutComponent } from "./layout/layout.component";
import { ForgotPasswordComponent } from "./authentication/forgotpassword/forgot-password.component";
import { DashboardComponent } from "./layout/dashboard/dashboard.component";
import { NotFoundComponent } from "./shared/components/not-found/not-found.component";
import { AuthtokenComponent } from "./authentication/authtoken/authtoken.component";
import { MenuComponent } from "./menu/menu.component";
import { AuthGuard } from "./core/guards/auth.guard";

export const routes: Routes = [
  { path: "", redirectTo: "/login", pathMatch: "full" },
  { path: "login", component: LoginComponent },
  { path: "AuthToken", component: AuthtokenComponent },
  { path: "forgotpassword", component: ForgotPasswordComponent },
  {
    path: "",
    component: LayoutComponent,
    children: [
      { path: "dashboard", component: DashboardComponent },
      {
        path: "container",
        loadChildren: () =>
          import("./modules/container/container.module").then(
            (m) => m.ContainerModule
          ),
        canActivate: [AuthGuard],
      },
      {
        path: "masters",
        loadChildren: () =>
          import("./modules/masters/masters.module").then(
            (m) => m.MastersModule
          ),
        canActivate: [AuthGuard],
      },
      {
        path: "reports",
        loadChildren: () =>
          import("./modules/reports/reports.module").then(
            (m) => m.ReportsModule
          ),
        canActivate: [AuthGuard],
      },
      {
        path: "spares",
        loadChildren: () =>
          import("./modules/spare-parts/spare-parts.module").then(
            (m) => m.SparePartsModule
          ),
        canActivate: [AuthGuard],
      },
      {
        path: "logs",
        loadChildren: () =>
          import("./modules/logs/logs.module").then((m) => m.LogsModule),
        canActivate: [AuthGuard],
      },
      { path: "", redirectTo: "dashboard", pathMatch: "full" },
      { path: "**", component: NotFoundComponent },
    ],
  },
  {
    path: "**",
    component: NotFoundComponent,
  },
];

export const appConfig = {
  providers: [provideHttpClient()],
  routes: routes, // Add routes here
};
