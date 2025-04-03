import { Routes } from '@angular/router';
import { LoginComponent } from './authentication/login/login.component';
import { ForgotpasswordComponent } from './authentication/forgotpassword/forgotpassword.component';
import { provideHttpClient } from '@angular/common/http';
import { LayoutComponent } from './layout/layout.component';
import { DashboardComponent } from './layout/dashboard/dashboard.component';


export const routes: Routes = [
    { path: '', redirectTo: '/login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'forgotpassword', component: ForgotpasswordComponent },
    {
        path: '', component: LayoutComponent,
        children:
            [
                { path: 'dashbaord', component: DashboardComponent },
            ]
    },


];

export const appConfig = {
    providers: [provideHttpClient()],
    routes: routes // Add routes here
};
